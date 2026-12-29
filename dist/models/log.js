"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = require("../db");
const user_1 = __importDefault(require("./user"));
class Log extends sequelize_1.Model {
}
exports.default = Log;
// Initialize the model
Log.init({
    id: {
        type: sequelize_1.DataTypes.BIGINT,
        autoIncrement: true,
        primaryKey: true,
    },
    chatId: {
        type: sequelize_1.DataTypes.BIGINT,
        allowNull: false,
        unique: true
    },
    type: {
        type: sequelize_1.DataTypes.STRING
    },
    message: {
        type: sequelize_1.DataTypes.STRING
    }
}, {
    sequelize: db_1.sequelize,
    tableName: 'logs',
    modelName: 'Log',
    timestamps: true
});
user_1.default.hasMany(Log, {
    foreignKey: 'chatId',
    onDelete: 'CASCADE',
});
Log.belongsTo(user_1.default, {
    foreignKey: 'chatId',
});
