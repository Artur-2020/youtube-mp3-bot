import {StatesService, UsersService} from '../services/index'
import {USER_STATES, DOWNLOAD_STATUS} from "../constants";
import {Message, User} from "node-telegram-bot-api";

/**
 * Create user state if not exists
 * @param message
 */
export default async function (message: Message) {
    const {id: chatId} = message.chat;

    const {id: userId, username, last_name, first_name} = message.from as User;
    const fullName = `${first_name}  ${last_name}`;

    const existsUser = await UsersService.getUserById(chatId);

    if (!existsUser) {
        await UsersService.createUser(
            {
                userId,
                full_name: fullName,
                chatId,
                username
            });
    }


    const existsState = await StatesService.getStateByChatId(chatId);

    if (existsState) return;
        const newData = {
            chatId,
            state: USER_STATES.IDLE,
            status: DOWNLOAD_STATUS.ACTIVE,
            generatedAudioCount: 0
        };

        await StatesService.createState(newData);

}