"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
const dotenv_1 = require("dotenv");
const path_1 = require("path");
const envPath = (0, path_1.join)((0, path_1.resolve)(__dirname, '../../'), '.env');
// Load environment variables from the `.env` file
(0, dotenv_1.config)({
    path: envPath,
});
const requiredEnvVars = ['BOT_TOKEN', 'DB_HOST', 'DB_PORT', 'DB_NAME', 'DB_USER', 'DB_PASSWORD', 'FREE_VIDEO_COUNT'];
requiredEnvVars.forEach((varName) => {
    if (!process.env[varName]) {
        throw new Error(`Missing required environment variable: ${varName}`);
    }
});
exports.config = {
    botToken: process.env.BOT_TOKEN,
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT) || 5432,
    database: process.env.DB_NAME || 'my_database',
    username: process.env.DB_USER || 'my_user',
    password: process.env.DB_PASSWORD || 'my_password',
    freeVideoCount: parseInt(process.env.FREE_VIDEO_COUNT) || 0
};
