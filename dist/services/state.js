"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const index_1 = require("../repositories/index");
class StateService {
    constructor(repository) {
        this.repository = repository;
    }
    /**
     * Create state data
     * @param data
     */
    async createState(data) {
        return this.repository.create(data);
    }
    /**
     * Get state by chatid
     * @param chatId
     */
    async getStateByChatId(chatId) {
        return this.repository.getStateByChatId(chatId);
    }
    /**
     * Update state by chatId
     * @param id
     * @param data
     */
    async updateState(id, data) {
        return this.repository.update({ chatId: id }, data);
    }
    /**
     * Get specific property from state like status or state
     * @param chatId
     * @param property
     */
    async getStatePropertyByChatId(chatId, property) {
        const state = await this.repository.getStateByChatId(chatId, [property]);
        if (!state)
            return null;
        return state.get(property);
    }
    /**
     * Increment generated video count for the chat
     * @param id
     */
    async incrementGeneratedVideoCount(id) {
        return this.repository.incrementGeneratedVideoCount(id);
    }
}
// Exporting a reusable instance of StateService with a repository
const stateRepository = new index_1.StatesRepository();
exports.default = new StateService(stateRepository);
