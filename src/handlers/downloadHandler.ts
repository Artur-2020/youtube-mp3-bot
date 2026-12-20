import downloadVideo from '../utils/downloadVideo';
import convertToAudio from '../utils/convertVideoToAudio';
import {getBotInstance} from '../instances/bot';
import {
    ensureAudioVideoDirsExists,
    getVideoPath,
    getAudioPath
} from '../utils/getPaths';
import {StatesService} from '../services';
import {USER_STATES, DOWNLOAD_STATUS} from '../constants';
import removeTemporaryFiles from '../utils/removeTemproraryFiles';
import updateProcessStatus from '../utils/updateProcessStatus';
import sendAudio from '../utils/sendAudioToUser';

/**
 * Downloads a YouTube video, converts it to audio and sends it to the user.
 *
 * @param youtubeUrl
 * @param chatId
 */
async function downloadHandler(
    youtubeUrl: string,
    chatId: number
): Promise<void> {
    const bot = await getBotInstance();

    let videoPath: string | undefined;
    let audioPath: string | undefined;
    let messageId: number | null = null;

    try {
        messageId = await updateProcessStatus({
            bot,
            chatId,
            status: DOWNLOAD_STATUS.STARTED
        });

        await ensureAudioVideoDirsExists();

        videoPath = getVideoPath();
        audioPath = getAudioPath();

        messageId = await updateProcessStatus({
            bot,
            chatId,
            status: DOWNLOAD_STATUS.DOWNLOADING,
            messageId
        });

        const videoInfo = await downloadVideo(videoPath, youtubeUrl);

        messageId = await updateProcessStatus({
            bot,
            chatId,
            status: DOWNLOAD_STATUS.CONVERTING,
            messageId
        });

        await convertToAudio(videoPath, audioPath);

        messageId = await updateProcessStatus({
            bot,
            chatId,
            status: DOWNLOAD_STATUS.SENDING,
            messageId
        });

        await sendAudio({
            info: videoInfo,
            bot,
            chatId,
            audioPath
        });

        await StatesService.incrementGeneratedVideoCount(chatId);

        await updateProcessStatus({
            bot,
            chatId,
            status: DOWNLOAD_STATUS.FINISHED,
            messageId
        });

    } finally {
        if (videoPath && audioPath) {
            try {
                await removeTemporaryFiles({ audioPath, videoPath });
            } catch (error) {
                console.error('Temporary file cleanup failed:', error);
            }
        }

        await StatesService.updateState(chatId, {
            state: USER_STATES.IDLE
        });
    }
}
export default downloadHandler;
