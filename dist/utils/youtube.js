"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getYoutubeClient = getYoutubeClient;
const ytdl_core_1 = require("@distube/ytdl-core");
let client;
/**
 * One YouTube session for the process.
 * Reuse the same instance for later downloads.
 */
function getYoutubeClient() {
    if (!client) {
        client = new ytdl_core_1.Ytdl();
    }
    return client;
}
