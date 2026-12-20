import TelegramBot from 'node-telegram-bot-api';
import {
    audioHandler,
    helpHandler,
    infoHelper
} from './commands';
export async function callbackHandler(
    query: TelegramBot.CallbackQuery,
    bot: TelegramBot
) {
    const chatId = query.message?.chat.id;

    if (!chatId || !query.data) {
        return;
    }

    await bot.answerCallbackQuery(query.id);

    switch (query.data) {
        case 'menu:audio':
            await audioHandler({ chatId, bot });
            break;

        case 'menu:account':
            await infoHelper({ chatId, bot });
            break;

        case 'menu:help':
            await helpHandler({ chatId, bot });
            break;
    }
}