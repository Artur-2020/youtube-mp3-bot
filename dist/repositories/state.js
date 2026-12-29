"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const base_1 = require("./base");
const index_1 = require("../models/index");
class StateRepository extends base_1.BaseRepository {
    constructor() {
        super(index_1.StatesModel);
    }
    async getStateByChatId(id, attributes) {
        return await this.findOne({ chatId: id }, { attributes });
    }
    async incrementGeneratedVideoCount(id) {
        await this.model.increment('generatedAudioCount', {
            by: 1,
            where: { chatId: id },
        });
    }
}
exports.default = StateRepository;
