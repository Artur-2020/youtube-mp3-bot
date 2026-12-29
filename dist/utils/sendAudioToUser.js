"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = downloadVideo;
/**
 * Send generated audio to user
 * @param info
 * @param bot
 * @param chatId
 * @param audioPath
 */
async function downloadVideo({ info, bot, chatId, audioPath }) {
    try {
        const { title, author, duration } = info;
        await bot.sendAudio(chatId, audioPath, {
            title,
            performer: author,
            duration: duration,
        });
    }
    catch (e) {
        console.error('Error during send to the user:', e);
        throw e;
    }
}
