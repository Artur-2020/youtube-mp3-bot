"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BotSingleton = void 0;
const node_telegram_bot_api_1 = __importDefault(require("node-telegram-bot-api"));
const config_1 = require("../config");
const constants_1 = require("../constants");
const BOT_TOKEN = config_1.config.botToken;
class BotSingleton {
    constructor() {
        this.bot = null;
        if (BotSingleton.instance) {
            return BotSingleton.instance;
        }
        this.bot = new node_telegram_bot_api_1.default(BOT_TOKEN, { polling: true });
        BotSingleton.instance = this;
    }
    async initializeCommands() {
        try {
            await this.bot?.setMyCommands(constants_1.BOT_COMMANDS);
        }
        catch (error) {
            throw error;
        }
    }
    static async getInstance() {
        if (!BotSingleton.instance) {
            const instance = new BotSingleton();
            await instance.initializeCommands(); // Initialize bot commands
            BotSingleton.instance = instance;
        }
        return BotSingleton.instance;
    }
    getBot() {
        if (!this.bot) {
            throw new Error('Bot is not initialized');
        }
        return this.bot;
    }
}
exports.BotSingleton = BotSingleton;
BotSingleton.instance = null;
