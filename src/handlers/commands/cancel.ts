import {COMMANDS_RESPONSES, DOWNLOAD_STATUS, USER_STATES} from "../../constants";
import {CommandHandlerInput} from "../../interfaces";
import {StatesService} from "../../services";

/**
 * Handler for the command cancel, restore user state to initial
 * @param chatId
 * @param bot
 */
export default async function ({chatId, bot}: CommandHandlerInput) {
    await StatesService.updateState(chatId, {state: USER_STATES.IDLE, status: DOWNLOAD_STATUS.CANCELED});
    await bot.sendMessage(chatId, COMMANDS_RESPONSES.cancel,  { parse_mode: 'HTML', disable_web_page_preview: true });
}