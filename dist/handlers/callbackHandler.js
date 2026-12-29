"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.callbackHandler = callbackHandler;
const commands_1 = require("./commands");
const services_1 = require("../services");
async function callbackHandler(query, bot) {
    const chatId = query.message?.chat.id;
    if (!chatId || !query.data || !query.message) {
        return;
    }
    await bot.answerCallbackQuery(query.id);
    const user = await services_1.UsersService.createUser(query.message);
    switch (query.data) {
        case 'menu:audio':
            await (0, commands_1.audioHandler)({ chatId, bot });
            break;
        case 'menu:account':
            await (0, commands_1.infoHelper)({ chatId, bot, user });
            break;
        case 'menu:help':
            await (0, commands_1.helpHandler)({ chatId, bot, user });
            break;
        case 'menu:cancel':
            await (0, commands_1.cancelHelper)({ chatId, bot, user });
    }
}
