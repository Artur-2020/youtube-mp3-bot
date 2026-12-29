"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const base_1 = require("./base");
const index_1 = require("../models/index");
class UserRepository extends base_1.BaseRepository {
    constructor() {
        super(index_1.UsersModel);
    }
}
exports.default = UserRepository;
