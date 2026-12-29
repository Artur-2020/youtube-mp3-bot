"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sequelize = void 0;
exports.initializeDatabase = initializeDatabase;
const sequelize_1 = require("sequelize");
exports.sequelize = new sequelize_1.Sequelize({
    dialect: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 5432,
    database: process.env.DB_NAME || 'my_database',
    username: process.env.DB_USER || 'my_user',
    password: process.env.DB_PASSWORD || 'my_password',
    logging: false, // Disable SQL logging for cleaner output
});
// Test connection
async function initializeDatabase() {
    try {
        await exports.sequelize.authenticate();
        console.log('Database connection has been established successfully.');
        await exports.sequelize.sync({ alter: true });
        console.log('Models synchronized.');
    }
    catch (error) {
        console.error('Unable to connect to the database:', error);
        process.exit(1);
    }
}
// Initialize the database when the app starts
