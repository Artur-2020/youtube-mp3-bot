import {getBotInstance} from './instances/bot';
import {messageHandler} from './handlers/messageHandler';
import {Message} from "node-telegram-bot-api";
import {handleError} from './handlers/errorHandler';
import {ValidationError} from "./custom_exeptions";
import {initializeDatabase} from './db';
import createUserState from "./utils/createUserState";
import { callbackHandler } from './handlers/callbackHandler';

async function main() {
    const bot = await getBotInstance();

// Inside main(), after getting the bot instance:

    bot.on('callback_query', async (query) => {
        try {
            await callbackHandler(query, bot);
        } catch (error: unknown) {
            console.error('Callback error:', error);
        }
    });
    bot.on('message', async (msg: Message) => {
        const chatId = msg.chat.id;

        try {
            console.log('sakjska')
            await createUserState(msg);
            await messageHandler({message: msg, bot});


            //@ts-ignore
        } catch (error: Error | ValidationError) {
            await handleError(chatId, error);
        }
    });
}


(async function () {
    await initializeDatabase();
    await main();
})()
