"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleError = handleError;
const custom_exeptions_1 = require("../custom_exeptions");
const bot_1 = require("../instances/bot");
const constants_1 = require("../constants");
const log_1 = __importDefault(require("../utils/log"));
const { somethingWentWrong, enospcError, ffmpegError } = constants_1.RESPONSES;
/**
 * Global error handling function
 * @param chatId
 * @param error
 */
async function handleError(chatId, error) {
    let type = 'error';
    const bot = await (0, bot_1.getBotInstance)();
    console.error('Error:', error);
    let text = somethingWentWrong;
    if (error instanceof custom_exeptions_1.ValidationError) {
        type = 'validation_error';
        text = error.message;
    }
    else if (error.message.includes('ENOSPC')) {
        type = 'enospc_error';
        text = enospcError;
    }
    else if (error.message.includes('ffmpeg')) {
        type = 'ffmpeg_error';
        text = ffmpegError;
    }
    (0, log_1.default)({
        type,
        message: error.message,
        chatId
    });
    await bot.sendMessage(chatId, text, {
        parse_mode: 'HTML'
    });
}
