"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = default_1;
const custom_exeptions_1 = require("../custom_exeptions");
const constants_1 = require("../constants");
const changeConstantValue_1 = __importDefault(require("../utils/changeConstantValue"));
const services_1 = require("../services");
const { alreadyMaxCount } = constants_1.RESPONSES;
/**
 * Check limit of the user for generating audio
 * @param chatId
 * @param user
 */
async function default_1(chatId, user) {
    const count = user?.state?.generatedAudioCount || '0';
    const available = user?.plan?.monthlyLimit;
    if (count && available && +count >= available) {
        const errorText = (0, changeConstantValue_1.default)(alreadyMaxCount, { count: count });
        await services_1.StatesService.updateState(chatId, { state: constants_1.USER_STATES.IDLE, status: constants_1.DOWNLOAD_STATUS.STOPPED });
        throw new custom_exeptions_1.ValidationError(errorText);
    }
}
