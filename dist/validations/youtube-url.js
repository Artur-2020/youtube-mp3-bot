"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = default_1;
const custom_exeptions_1 = require("../custom_exeptions");
const constants_1 = require("../constants");
const ytdl_core_1 = require("@distube/ytdl-core");
const { invalidYoutubeURL } = constants_1.RESPONSES;
/**
 * Function for validating YouTube url
 * @param text
 */
async function default_1(text) {
    if (!(0, ytdl_core_1.parseVideoId)(text)) {
        throw new custom_exeptions_1.ValidationError(invalidYoutubeURL);
    }
}
