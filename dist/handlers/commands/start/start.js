"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = default_1;
const constants_1 = require("../../../constants");
const start_keyboard_1 = require("./start.keyboard");
/**
 * Handler for the command /start
 * @param chatId
 * @param bot
 */
async function default_1({ chatId, bot }) {
    await bot.sendMessage(chatId, constants_1.COMMANDS_RESPONSES.start, {
        parse_mode: 'Markdown',
        reply_markup: start_keyboard_1.mainMenuKeyboard
    });
}
