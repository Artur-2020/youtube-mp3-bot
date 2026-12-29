"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = default_1;
const constants_1 = require("../../constants");
const services_1 = require("../../services");
/**
 * Handler for the command cancel, restore user state to initial
 * @param chatId
 * @param bot
 */
async function default_1({ chatId, bot }) {
    await services_1.StatesService.updateState(chatId, { state: constants_1.USER_STATES.IDLE, status: constants_1.DOWNLOAD_STATUS.CANCELED });
    await bot.sendMessage(chatId, constants_1.COMMANDS_RESPONSES.cancel, { parse_mode: 'HTML', disable_web_page_preview: true });
}
