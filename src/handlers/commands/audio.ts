import {StatesService} from "../../services";
import {COMMANDS_RESPONSES, DOWNLOAD_STATUS, USER_STATES} from "../../constants";
import {CommandHandlerInput} from "../../interfaces";

/**
 * Handler for the command /audio
 * @param chatId
 * @param bot
 */
export default async function ({chatId, bot}: CommandHandlerInput) {
    await StatesService.updateState(chatId, {
        state: USER_STATES.WAITING_FOR_VIDEO,
        status: DOWNLOAD_STATUS.ACTIVE
    }
    );

    await bot.sendMessage(chatId, COMMANDS_RESPONSES.audio);

}