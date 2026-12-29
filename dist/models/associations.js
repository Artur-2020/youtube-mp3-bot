"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.setupAssociations = setupAssociations;
const state_1 = __importDefault(require("./state"));
const user_1 = __importDefault(require("./user"));
const log_1 = __importDefault(require("./log"));
const plan_1 = __importDefault(require("./plan"));
function setupAssociations() {
    // Plan <-> User
    plan_1.default.hasMany(user_1.default, { foreignKey: 'planId', as: 'users' });
    user_1.default.belongsTo(plan_1.default, { foreignKey: 'planId', as: 'plan' });
    // User <-> State
    user_1.default.hasOne(state_1.default, { foreignKey: 'chatId', onDelete: 'CASCADE', as: 'state' });
    state_1.default.belongsTo(user_1.default, { foreignKey: 'chatId', as: 'user' });
    // User <-> Log
    user_1.default.hasMany(log_1.default, { foreignKey: 'chatId', onDelete: 'CASCADE' });
    log_1.default.belongsTo(user_1.default, { foreignKey: 'chatId' });
}
