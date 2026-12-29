"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = default_1;
const constants_1 = require("../../constants");
const services_1 = require("../../services");
const changeConstantValue_1 = __importDefault(require("../../utils/changeConstantValue"));
/**
 * Handler for the command info, send user generated video count
 * @param chatId
 * @param bot
 * @param user
 */
async function default_1({ chatId, bot, user }) {
    const count = user?.state?.generatedAudioCount || '0';
    const monthlyLimit = user?.plan?.monthlyLimit ?? 0;
    const planName = user?.plan?.name ?? 'Free';
    const percentage = (+count / monthlyLimit) * 100;
    const responseMessage = (0, changeConstantValue_1.default)(constants_1.COMMANDS_RESPONSES.info, { count: count, plan: planName, limit: monthlyLimit, percentage });
    await services_1.StatesService.updateState(chatId, { state: constants_1.USER_STATES.IDLE });
    await bot.sendMessage(chatId, responseMessage, { parse_mode: 'Markdown', disable_web_page_preview: true });
}
