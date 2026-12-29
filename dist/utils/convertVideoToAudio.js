"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = convertVideoToAudio;
const fluent_ffmpeg_1 = __importDefault(require("fluent-ffmpeg"));
/**
 * Convert video to audio with ffmpeg
 * @param videoPath
 * @param audioPath
 */
async function convertVideoToAudio(videoPath, audioPath) {
    try {
        await new Promise((resolve, reject) => {
            (0, fluent_ffmpeg_1.default)(videoPath)
                .audioCodec('libmp3lame')
                .format('mp3')
                .on('end', (_stdout, _stderr) => resolve()) // Adjusting the callback to match types
                .on('error', (_err, _stdout, _stderr) => reject(_err)) // Adjusting the callback to match types
                .save(audioPath);
        });
    }
    catch (e) {
        console.log('Error during video to audio conversion:', e);
        throw e;
    }
}
