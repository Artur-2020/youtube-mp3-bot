"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = default_1;
const services_1 = require("../../services");
const constants_1 = require("../../constants");
/**
 * Handler for the command /audio
 * @param chatId
 * @param bot
 */
async function default_1({ chatId, bot }) {
    await services_1.StatesService.updateState(chatId, {
        state: constants_1.USER_STATES.WAITING_FOR_VIDEO,
        status: constants_1.DOWNLOAD_STATUS.ACTIVE
    });
    await bot.sendMessage(chatId, constants_1.COMMANDS_RESPONSES.audio);
}
