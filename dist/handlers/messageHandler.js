"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.messageHandler = messageHandler;
const commands_1 = require("./commands");
/**
 * Function for handle messages from the user and check which type of answer to send
 * @param message
 * @param bot
 */
async function messageHandler({ message, bot, user }) {
    const { chat: { id: chatId }, text } = message;
    const responseText = text?.toLowerCase() || '';
    switch (responseText) {
        case '/start':
            await (0, commands_1.startHandler)({ chatId, bot });
            break;
        case '/audio':
            await (0, commands_1.audioHandler)({ chatId, bot });
            break;
        case '/info':
            await (0, commands_1.infoHelper)({ chatId, bot, user });
            break;
        case '/help':
            await (0, commands_1.helpHandler)({ chatId, bot });
            break;
        case '/cancel':
            await (0, commands_1.cancelHelper)({ chatId, bot });
            break;
        default:
            await (0, commands_1.otherHandler)({ chatId, bot, text: text || '', user });
            break;
    }
}
