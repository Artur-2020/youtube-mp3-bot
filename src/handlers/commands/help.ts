import TelegramBot from "node-telegram-bot-api";
import {COMMANDS_RESPONSES, USER_STATES} from "../../constants";
import {CommandHandlerInput} from "../../interfaces";
import {StatesService} from "../../services";

/**
 * Handler for the command /help
 * @param chatId
 * @param bot
 */
export default async function ({chatId, bot}: CommandHandlerInput) {
    await StatesService.updateState(chatId, {state: USER_STATES.IDLE});
    await bot.sendMessage(chatId, COMMANDS_RESPONSES.help, { parse_mode: 'Markdown', disable_web_page_preview: true });

}