
import { StatesRepository } from '../repositories/index';
import { CreateStateDTO } from '../interfaces';

class StateService {
    private repository: StatesRepository;

    constructor(repository: StatesRepository) {
        this.repository = repository;
    }

    /**
     * Create state data
     * @param data
     */

    async createState(data: CreateStateDTO) {
        return this.repository.create(data);
    }

    /**
     * Get state by chatid
     * @param chatId
     */
    async getStateByChatId(chatId: number) {
        return this.repository.getStateByChatId(chatId);
    }

    /**
     * Update state by chatId
     * @param id
     * @param data
     */
    async updateState(id: number, data: Partial<CreateStateDTO>) {
        return this.repository.update({ chatId: id }, data);
    }

    /**
     * Get specific property from state like status or state
     * @param chatId
     * @param property
     */
    async getStatePropertyByChatId(
        chatId: number,
        property: Extract<keyof CreateStateDTO, string>
    ) {
        const state = await this.repository.getStateByChatId(chatId, [property]);

        if (!state) return null;

        return state.get(property);
    }

    /**
     * Increment generated video count for the chat
     * @param id
     */
    async incrementGeneratedVideoCount(id: number) {
        return this.repository.incrementGeneratedVideoCount(id);
    }
}

// Exporting a reusable instance of StateService with a repository
const stateRepository = new StatesRepository();

export default new StateService(stateRepository);
