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
exports.getAudioPath = exports.getVideoPath = exports.ensureAudioVideoDirsExists = void 0;
const path_1 = require("path");
const fsExtra = __importStar(require("fs-extra"));
const resolvedPath = (0, path_1.resolve)();
const videoDir = 'downloads';
const audioDir = 'downloads/audio';
/**
 * Check if the folders for audio and video does not exists create
 */
const ensureAudioVideoDirsExists = async () => {
    await fsExtra.ensureDir(videoDir);
    await fsExtra.ensureDir(audioDir);
};
exports.ensureAudioVideoDirsExists = ensureAudioVideoDirsExists;
/**
 * Send video path for the saving downloaded video
 */
const getVideoPath = () => {
    return (0, path_1.join)(resolvedPath, videoDir, `video_${Date.now()}.mp4`);
};
exports.getVideoPath = getVideoPath;
/**
 * Send audio path for saving audio after convert
 */
const getAudioPath = () => {
    return (0, path_1.join)(resolvedPath, audioDir, `audio_${Date.now()}.mp3`);
};
exports.getAudioPath = getAudioPath;
