import TelegramBot from 'node-telegram-bot-api';
import {
    audioHandler,
    helpHandler,
    infoHelper,
    cancelHelper
} from './commands';
import {UsersService} from "../services";
export async function callbackHandler(
    query: TelegramBot.CallbackQuery,
    bot: TelegramBot
) {
    const chatId = query.message?.chat.id;

    if (!chatId || !query.data || !query.message) {
        return;
    }

    await bot.answerCallbackQuery(query.id);
    const user = await UsersService.createUser(query.message);

    switch (query.data) {
        case 'menu:audio':
            await audioHandler({ chatId, bot });
            break;

        case 'menu:account':
            await infoHelper({ chatId, bot, user });
            break;

        case 'menu:help':
            await helpHandler({ chatId, bot, user });
            break;

        case 'menu:cancel':
            await cancelHelper({ chatId, bot, user });
    }
}