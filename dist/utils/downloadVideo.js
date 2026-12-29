"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = downloadVideo;
const fs = __importStar(require("fs"));
const youtube_1 = require("./youtube");
const ytdl_core_1 = require("@distube/ytdl-core");
/**
 * Download video from YouTube
 * @param videoPath
 * @param youtubeUrl
 */
async function downloadVideo(videoPath, youtubeUrl) {
    const writeStream = fs.createWriteStream(videoPath);
    try {
        const yt = (0, youtube_1.getYoutubeClient)();
        const videoInfo = await yt.getInfo(youtubeUrl);
        const { title, lengthSeconds, author } = videoInfo.videoDetails;
        const authorName = author.name;
        console.log(`Downloading video: ${title}`);
        console.log(`Duration: ${Math.floor(Number(lengthSeconds) / 60)}:${Number(lengthSeconds) % 60} minutes`);
        console.log(`Uploaded by: ${authorName}`);
        const videoStream = yt.download(videoInfo, {
            quality: ytdl_core_1.Quality.HighestAudio,
            filter: { hasAudio: true, hasVideo: false },
        });
        videoStream.pipe(writeStream);
        await new Promise((resolve, reject) => {
            writeStream.on('finish', resolve);
            writeStream.on('error', reject);
            videoStream.on('error', (error) => {
                writeStream.destroy();
                reject(error);
            });
        });
        console.log('Download complete.');
        return { title, author: authorName, duration: lengthSeconds };
    }
    catch (e) {
        writeStream.destroy();
        console.error('Error during video download:', e);
        throw e;
    }
}
