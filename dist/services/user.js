"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const index_1 = require("../repositories/index");
const index_2 = require("./index");
const constants_1 = require("../constants");
const models_1 = require("../models");
class UserService {
    constructor(repository) {
        this.repository = repository;
    }
    /**
     * Create user
     * @param message
     */
    async createUser(message) {
        const { id: chatId } = message.chat;
        const { id: userId, username, last_name, first_name } = message.from;
        const fullName = [first_name, last_name]
            .filter(Boolean)
            .join(' ');
        // 1. Check whether user exists
        let existsUser = await this.getUserById(chatId);
        // 2. Create user if it doesn't exist
        if (!existsUser) {
            await this.repository.create({
                userId,
                full_name: fullName,
                chatId,
                username
            });
        }
        // 3. Check whether state exists
        const existsState = await index_2.StatesService.getStateByChatId(chatId);
        // 4. Create default state if necessary
        if (!existsState) {
            await index_2.StatesService.createState({
                chatId,
                state: constants_1.USER_STATES.IDLE,
                status: constants_1.DOWNLOAD_STATUS.ACTIVE,
                generatedAudioCount: 0
            });
        }
        // 5. Fetch user with associations
        const user = await this.getUserById(chatId);
        if (!user) {
            throw new Error(`Failed to retrieve user: ${chatId}`);
        }
        return user;
    }
    async getUserById(chatId) {
        const data = await this.repository.findOne({ chatId }, {
            include: [
                { model: models_1.PlanModel, as: 'plan' },
                { model: models_1.StatesModel, as: 'state' }
            ]
        });
        return data ? data.toJSON() : null;
    }
}
// Exporting a reusable instance of UserService with a repository
const userRepository = new index_1.UsersRepository();
exports.default = new UserService(userRepository);
