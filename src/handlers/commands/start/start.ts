import TelegramBot from "node-telegram-bot-api";
import {COMMANDS_RESPONSES} from "../../../constants";
import {CommandHandlerInput} from "../../../interfaces";
import {mainMenuKeyboard} from "./start.keyboard"

/**
 * Handler for the command /start
 * @param chatId
 * @param bot
 */
export default async function ({chatId, bot}: CommandHandlerInput) {
    await bot.sendMessage(
        chatId,
        COMMANDS_RESPONSES.start,
        {
            parse_mode: 'Markdown',
            reply_markup: mainMenuKeyboard
        }
    );

}