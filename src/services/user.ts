import {UsersRepository} from '../repositories/index';
import {Message, User} from "node-telegram-bot-api";
import {StatesService, UsersService} from "./index";
import {DOWNLOAD_STATUS, USER_STATES} from "../constants";
import {PlanModel, StatesModel} from "../models";
import {IUser} from "../interfaces";

class UserService {
    private repository: UsersRepository;

    constructor(repository: UsersRepository) {
        this.repository = repository;
    }

    /**
     * Create user
     * @param message
     */


    async createUser(message: Message): Promise<IUser> {
        const { id: chatId } = message.chat;

        const {
            id: userId,
            username,
            last_name,
            first_name
        } = message.from as User;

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
        const existsState = await StatesService.getStateByChatId(chatId);

        // 4. Create default state if necessary
        if (!existsState) {
            await StatesService.createState({
                chatId,
                state: USER_STATES.IDLE,
                status: DOWNLOAD_STATUS.ACTIVE,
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

    async getUserById(chatId: number): Promise<IUser | null> {
        const data = await this.repository.findOne(
            { chatId },
            {
                include: [
                    { model: PlanModel, as: 'plan' },
                    { model: StatesModel, as: 'state' }
                ]
            }
        );

        return data ? data.toJSON() as IUser : null;
    }

}

// Exporting a reusable instance of UserService with a repository
const userRepository = new UsersRepository();

export default new UserService(userRepository);
