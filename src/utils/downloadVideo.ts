import * as fs from 'fs';
import {VideoInfo} from "../interfaces";
import {getYoutubeClient} from "./youtube";

/**
 * Download video from YouTube
 * @param videoPath
 * @param youtubeUrl
 */

export default async function downloadVideo(videoPath: string, youtubeUrl: string): Promise<VideoInfo> {
    const writeStream = fs.createWriteStream(videoPath);

    try {
        const {Quality} = await import('@distube/ytdl-core');
        const yt = await getYoutubeClient();
        const videoInfo = await yt.getInfo(youtubeUrl);
        const {title, lengthSeconds, author} = videoInfo.videoDetails;
        const authorName = author.name;

        console.log(`Downloading video: ${title}`);
        console.log(`Duration: ${Math.floor(Number(lengthSeconds) / 60)}:${Number(lengthSeconds) % 60} minutes`);
        console.log(`Uploaded by: ${authorName}`);

        const videoStream = yt.download(videoInfo, {
            quality: Quality.HighestAudio,
            filter: {hasAudio: true, hasVideo: false},
        });

        videoStream.pipe(writeStream);

        await new Promise<void>((resolve, reject) => {
            writeStream.on('finish', resolve);
            writeStream.on('error', reject);
            videoStream.on('error', (error) => {
                writeStream.destroy();
                reject(error);
            });
        });

        console.log('Download complete.');
        return {title, author: authorName, duration: lengthSeconds};
    } catch (e) {
        writeStream.destroy();
        console.error('Error during video download:', e);
        throw e;
    }
}
