"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getBotInstance = void 0;
const bot_type_1 = require("./bot_type");
let botInstance = null;
const getBotInstance = async () => {
    if (!botInstance) {
        botInstance = await bot_type_1.BotSingleton.getInstance();
    }
    return botInstance.getBot();
};
exports.getBotInstance = getBotInstance;
