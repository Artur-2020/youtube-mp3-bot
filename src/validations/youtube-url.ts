import {ValidationError} from "../custom_exeptions";
import {RESPONSES} from "../constants";

const {invalidYoutubeURL} = RESPONSES;

/**
 * Function for validating YouTube url
 * @param text
 */
export default async function (text: string) {
    const {parseVideoId} = await import('@distube/ytdl-core');
    if (!parseVideoId(text)) {
        throw new ValidationError(invalidYoutubeURL);
    }
}
