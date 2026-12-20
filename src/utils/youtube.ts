import type {Ytdl} from '@distube/ytdl-core';

let client: Ytdl | undefined;
let clientPromise: Promise<Ytdl> | undefined;

/**
 * One YouTube session for the process. v5 keeps visitor data and PO tokens on the instance,
 * so later downloads should reuse it.
 */
export async function getYoutubeClient(): Promise<Ytdl> {
    if (client) {
        return client;
    }

    if (!clientPromise) {
        clientPromise = import('@distube/ytdl-core')
            .then(({Ytdl}) => {
                client = new Ytdl();
                return client;
            })
            .catch((error: unknown) => {
                clientPromise = undefined;
                throw error;
            });
    }

    return clientPromise;
}
