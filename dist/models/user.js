"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const db_1 = require("../db");
// Define the State model
class User extends sequelize_1.Model {
}
exports.default = User;
// Initialize the model
User.init({
    planId: {
        type: sequelize_1.DataTypes.BIGINT,
        allowNull: true,
        references: {
            model: 'plans',
            key: 'id',
        },
    },
    chatId: {
        primaryKey: true,
        type: sequelize_1.DataTypes.BIGINT,
        allowNull: false,
        unique: true
    },
    userId: {
        type: sequelize_1.DataTypes.BIGINT,
        allowNull: false,
        unique: true
    },
    username: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true,
        unique: true
    },
    full_name: {
        type: sequelize_1.DataTypes.STRING,
        allowNull: true
    },
}, {
    sequelize: db_1.sequelize,
    tableName: 'users',
    modelName: 'User',
    timestamps: true
});
