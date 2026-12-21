import {config} from '../config';

export const BOT_COMMANDS = [
    {command: '/start', description: 'Welcome'},
    {command: '/audio', description: 'Get audio of the video from youtube'},
    {command: '/info', description: 'Get info about generated audio'},
    {command: '/help', description: 'Get Help'},
    {command: '/cancel', description: `Cancel the current operation`},
];

const commandList = BOT_COMMANDS.map(command => command.command).join(', ');

export enum USER_STATES {
    IDLE = 'idle',
    WAITING_FOR_VIDEO = 'waiting_for_video'
}

export enum DOWNLOAD_STATUS {
    ACTIVE = 'active',
    STARTED = 'started',
    DOWNLOADING = 'downloading',
    CONVERTING = 'converting',
    SENDING = 'sending',
    FINISHED = 'finished',
    FAILED = 'failed',
    STOPPED = 'stopped',
    CANCELED = 'canceled',
}

export const STATUS_TEXTS: Partial<Record<DOWNLOAD_STATUS, string>> = {
    [DOWNLOAD_STATUS.STARTED]:
        '🔗 Link received! Preparing your audio...',

    [DOWNLOAD_STATUS.DOWNLOADING]:
        '⬇️ Downloading audio from YouTube...',

    [DOWNLOAD_STATUS.CONVERTING]:
        '🎧 Processing your audio. Almost there!',

    [DOWNLOAD_STATUS.SENDING]:
        '📤 Your audio is ready! Sending it to you...',

    [DOWNLOAD_STATUS.FINISHED]:
        '✅ Successfully completed! Enjoy your audio. 🎵',

    [DOWNLOAD_STATUS.FAILED]:
        '❌ Something went wrong while processing your audio.'
};

export const COMMANDS_RESPONSES = {
    start: `
🎵 *YouTube Audio Bot*

Welcome!

Convert YouTube videos into audio files quickly and easily.

Choose an option below to get started.
`,
    info: `📊 **Your Account Information**\n\n` +
        `💎 Plan: **{plan}**\n` +
        `🎵 Audio files generated: **{count} / {limit}**\n\n` +
        `You have used **{percentage}%** of your monthly audio limit.`,
    help: `📌 **Help Menu**\n\n` +
        `If you need assistance or have any questions, feel free to reach out to our admin directly:\n` +
        `[Contact Admin](https://t.me/Art_Sahakyan)\n\n` +
        `You can also use the available commands:\n` +
        `${commandList} \n` +
        `We're here to help! 😊`,
    audio: 'Please send a YouTube link, and I will convert it to audio.',
    cancel:
        '❌ <b>Operation cancelled.</b>\n\n' +
        'You can start a new download anytime using /audio. 🎵',
};
export const RESPONSES = {
    alreadyMaxCount:
        `🎉 <b>You've reached your free download limit!</b>\n\n` +
        `You've generated <b>{count}</b> audio files.\n\n` +
        `Thank you for using our bot! If you need assistance, contact us using /help. 😊`,

    somethingWentWrong:
        `❌ <b>Something went wrong.</b>\n\n` +
        `We couldn't complete your request. Please try again later.`,

    invalidYoutubeURL:
        `⚠️ <b>Invalid YouTube link.</b>\n\n` +
        `Please send a valid YouTube video URL and try again.`,

    enospcError:
        `⚠️ <b>Server storage is temporarily unavailable.</b>\n\n` +
        `We couldn't process your audio right now. Please try again later.`,

    ffmpegError:
        `🎧 <b>Audio processing failed.</b>\n\n` +
        `We couldn't convert this video into audio. Please try another video.`,

    invalidCommand:
        `🤔 <b>I didn't understand that command.</b>\n\n` +
        `Here are the commands you can use:\n\n` +
        `🎵 /audio — Download audio from YouTube\n` +
        `👤 /info — View your account information\n` +
        `❓ /help — Get help\n` +
        `🏠 /start — Open the main menu\n\n` +
        `Or simply use the buttons below! 😊`
};

