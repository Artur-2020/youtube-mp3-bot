"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const index_1 = require("../repositories/index");
class LogsService {
    constructor(repository) {
        this.repository = repository;
    }
    /**
     * Create user
     * @param data
     */
    async LOG(data) {
        return await this.repository.create(data);
    }
}
// Exporting a reusable instance of LogsService with a repository
const logsRepository = new index_1.LogsRepository();
exports.default = new LogsService(logsRepository);
