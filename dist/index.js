"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const bot_1 = require("./instances/bot");
const messageHandler_1 = require("./handlers/messageHandler");
const errorHandler_1 = require("./handlers/errorHandler");
const db_1 = require("./db");
const services_1 = require("./services");
const callbackHandler_1 = require("./handlers/callbackHandler");
async function main() {
    const bot = await (0, bot_1.getBotInstance)();
    // Inside main(), after getting the bot instance:
    bot.on('callback_query', async (query) => {
        try {
            await (0, callbackHandler_1.callbackHandler)(query, bot);
        }
        catch (error) {
            console.error('Callback error:', error);
        }
    });
    bot.on('message', async (msg) => {
        const chatId = msg.chat.id;
        try {
            const user = await services_1.UsersService.createUser(msg);
            await (0, messageHandler_1.messageHandler)({ message: msg, bot, user });
            //@ts-ignore
        }
        catch (error) {
            await (0, errorHandler_1.handleError)(chatId, error);
        }
    });
}
(async function () {
    await (0, db_1.initializeDatabase)();
    await main();
})();
