import {COMMANDS_RESPONSES, USER_STATES} from "../../constants";
import {CommandHandlerInput} from "../../interfaces";
import {StatesService} from "../../services";
import replaceConstantValues from '../../utils/changeConstantValue';

/**
 * Handler for the command info, send user generated video count
 * @param chatId
 * @param bot
 * @param user
 */
export default async function ({chatId, bot, user}: CommandHandlerInput) {
    const count = user?.state?.generatedAudioCount || '0';
    const monthlyLimit = user?.plan?.monthlyLimit ?? 0;
    const planName = user?.plan?.name ?? 'Free';
    const percentage = (+count / monthlyLimit) * 100;
    const responseMessage = replaceConstantValues(COMMANDS_RESPONSES.info, {count: count as string, plan: planName, limit: monthlyLimit, percentage})
    await StatesService.updateState(chatId, {state: USER_STATES.IDLE});
    await bot.sendMessage(chatId, responseMessage, { parse_mode: 'Markdown', disable_web_page_preview: true });

}