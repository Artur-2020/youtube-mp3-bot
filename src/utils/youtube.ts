import { Ytdl } from '@distube/ytdl-core';

let client: Ytdl | undefined;

/**
 * One YouTube session for the process.
 * Reuse the same instance for later downloads.
 */
export function getYoutubeClient(): Ytdl {
    if (!client) {
        client = new Ytdl();
    }

    return client;
}