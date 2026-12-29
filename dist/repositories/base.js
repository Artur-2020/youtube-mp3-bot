"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseRepository = void 0;
class BaseRepository {
    constructor(model) {
        this.model = model;
    }
    async create(data) {
        return await this.model.create(data);
    }
    async findOne(where, options) {
        return await this.model.findOne({ where, ...options });
    }
    async findAll(options) {
        return await this.model.findAll(options);
    }
    async update(where, data) {
        const [updatedCount] = await this.model.update(data, {
            where,
            returning: true
        });
        return updatedCount > 0;
    }
    async delete(where) {
        const deletedCount = await this.model.destroy({ where });
        return deletedCount > 0;
    }
}
exports.BaseRepository = BaseRepository;
