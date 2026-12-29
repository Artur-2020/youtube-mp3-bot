"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const base_1 = require("./base");
const index_1 = require("../models/index");
class LogsRepository extends base_1.BaseRepository {
    constructor() {
        super(index_1.LogsModel);
    }
}
exports.default = LogsRepository;
