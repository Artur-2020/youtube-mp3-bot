import {youtubeLinkValidator, audioCountValidator} from '../../validations/index'
import {StatesService} from "../../services";
import {RESPONSES, USER_STATES} from "../../constants";
import downloadHandler from "../downloadHandler";
import {OtherCommandInput} from "../../interfaces";
import {mainMenuKeyboard} from "./start/start.keyboard";

const {invalidCommand} = RESPONSES;

/**
 * Handler for the command other, making validations for YouTube link if user waiting for video and handle downloading
 * @param chatId
 * @param bot
 * @param text
 */
export default async function ({chatId, bot, text}: OtherCommandInput) {
    const currentState = await StatesService.getStatePropertyByChatId(chatId, 'state');

    console.log('currentState', currentState);
    switch (currentState) {
        case USER_STATES.WAITING_FOR_VIDEO:
            await youtubeLinkValidator(text);
            await audioCountValidator(chatId);
            await downloadHandler(text, chatId);
            break;
        default :
            await bot.sendMessage(chatId, invalidCommand, {
                parse_mode: 'HTML',
                reply_markup: mainMenuKeyboard
            });
    }
}