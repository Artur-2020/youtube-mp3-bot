"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const downloadVideo_1 = __importDefault(require("../utils/downloadVideo"));
const convertVideoToAudio_1 = __importDefault(require("../utils/convertVideoToAudio"));
const bot_1 = require("../instances/bot");
const getPaths_1 = require("../utils/getPaths");
const services_1 = require("../services");
const constants_1 = require("../constants");
const removeTemproraryFiles_1 = __importDefault(require("../utils/removeTemproraryFiles"));
const updateProcessStatus_1 = __importDefault(require("../utils/updateProcessStatus"));
const sendAudioToUser_1 = __importDefault(require("../utils/sendAudioToUser"));
/**
 * Downloads a YouTube video, converts it to audio and sends it to the user.
 *
 * @param youtubeUrl
 * @param chatId
 */
async function downloadHandler(youtubeUrl, chatId) {
    const bot = await (0, bot_1.getBotInstance)();
    let videoPath;
    let audioPath;
    let messageId = null;
    try {
        messageId = await (0, updateProcessStatus_1.default)({
            bot,
            chatId,
            status: constants_1.DOWNLOAD_STATUS.STARTED
        });
        await (0, getPaths_1.ensureAudioVideoDirsExists)();
        videoPath = (0, getPaths_1.getVideoPath)();
        audioPath = (0, getPaths_1.getAudioPath)();
        messageId = await (0, updateProcessStatus_1.default)({
            bot,
            chatId,
            status: constants_1.DOWNLOAD_STATUS.DOWNLOADING,
            messageId
        });
        const videoInfo = await (0, downloadVideo_1.default)(videoPath, youtubeUrl);
        messageId = await (0, updateProcessStatus_1.default)({
            bot,
            chatId,
            status: constants_1.DOWNLOAD_STATUS.CONVERTING,
            messageId
        });
        await (0, convertVideoToAudio_1.default)(videoPath, audioPath);
        messageId = await (0, updateProcessStatus_1.default)({
            bot,
            chatId,
            status: constants_1.DOWNLOAD_STATUS.SENDING,
            messageId
        });
        await (0, sendAudioToUser_1.default)({
            info: videoInfo,
            bot,
            chatId,
            audioPath
        });
        await services_1.StatesService.incrementGeneratedVideoCount(chatId);
        await (0, updateProcessStatus_1.default)({
            bot,
            chatId,
            status: constants_1.DOWNLOAD_STATUS.FINISHED,
            messageId
        });
    }
    finally {
        if (videoPath && audioPath) {
            try {
                await (0, removeTemproraryFiles_1.default)({ audioPath, videoPath });
            }
            catch (error) {
                console.error('Temporary file cleanup failed:', error);
            }
        }
        await services_1.StatesService.updateState(chatId, {
            state: constants_1.USER_STATES.IDLE
        });
    }
}
exports.default = downloadHandler;
