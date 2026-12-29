"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = default_1;
const index_1 = require("../../validations/index");
const services_1 = require("../../services");
const constants_1 = require("../../constants");
const downloadHandler_1 = __importDefault(require("../downloadHandler"));
const start_keyboard_1 = require("./start/start.keyboard");
const { invalidCommand } = constants_1.RESPONSES;
/**
 * Handler for the command other, making validations for YouTube link if user waiting for video and handle downloading
 * @param chatId
 * @param bot
 * @param text
 * @param user
 */
async function default_1({ chatId, bot, text, user }) {
    const currentState = await services_1.StatesService.getStatePropertyByChatId(chatId, 'state');
    switch (currentState) {
        case constants_1.USER_STATES.WAITING_FOR_VIDEO:
            await (0, index_1.youtubeLinkValidator)(text);
            await (0, index_1.audioCountValidator)(chatId, user);
            await (0, downloadHandler_1.default)(text, chatId);
            break;
        default:
            await bot.sendMessage(chatId, invalidCommand, {
                parse_mode: 'HTML',
                reply_markup: start_keyboard_1.mainMenuKeyboard
            });
    }
}
