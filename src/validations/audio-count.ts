import {ValidationError} from "../custom_exeptions";
import {COMMANDS_RESPONSES, DOWNLOAD_STATUS, RESPONSES, USER_STATES} from "../constants";
import {IUser} from "../interfaces";
import replaceConstantValues from "../utils/changeConstantValue";
import {StatesService} from "../services";

const {alreadyMaxCount} = RESPONSES;

/**
 * Check limit of the user for generating audio
 * @param chatId
 * @param user
 */
export default async function (chatId: number, user?: IUser) {
    const count = user?.state?.generatedAudioCount || '0';
    const available = user?.plan?.monthlyLimit
    if (count && available && +count >= available) {
        const errorText = replaceConstantValues(alreadyMaxCount, {count: count as string});
        await StatesService.updateState(chatId, {state: USER_STATES.IDLE, status: DOWNLOAD_STATUS.STOPPED});
        throw new ValidationError(errorText);
    }
}