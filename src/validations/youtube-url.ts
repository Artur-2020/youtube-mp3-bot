import {ValidationError} from "../custom_exeptions";
import {RESPONSES} from "../constants";
import {parseVideoId} from '@distube/ytdl-core'

const {invalidYoutubeURL} = RESPONSES;

/**
 * Function for validating YouTube url
 * @param text
 */
export default async function (text: string) {
    if (!parseVideoId(text)) {
        throw new ValidationError(invalidYoutubeURL);
    }
}
