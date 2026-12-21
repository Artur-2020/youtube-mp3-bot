import {
    startHandler,
    audioHandler,
    otherHandler,
    helpHandler,
    infoHelper,
    cancelHelper
} from './commands';
import {MessageHandlerInput} from "../interfaces";
import {StatesService, UsersService} from "../services";
import {USER_STATES} from "../constants";

/**
 * Function for handle messages from the user and check which type of answer to send
 * @param message
 * @param bot
 */
export async function messageHandler({message, bot, user}: MessageHandlerInput) {

    const {chat: {id: chatId}, text} = message;
    const responseText = text?.toLowerCase() || '';

    switch (responseText) {
        case '/start':
            await startHandler({chatId, bot})
            break;

        case '/audio':
            await audioHandler({chatId, bot});
            break;

        case '/info':
            await infoHelper({chatId, bot, user});
            break;

        case '/help':
            await helpHandler({chatId, bot});
            break;

        case '/cancel':
            await cancelHelper({chatId, bot});
            break;
        default:
            await otherHandler({chatId, bot, text: text || '', user});
            break;
    }
}
