import { createStateDTO, UpdateStateStatus } from "../interfaces";
import { STATUS_TEXTS } from "../constants";
import { StatesService } from "../services";

export default async function ({
                                   bot,
                                   chatId,
                                   status,
                                   messageId
                               }: UpdateStateStatus): Promise<number | null> {

    const statusText = STATUS_TEXTS[status];

    const dataForUpdate: Partial<createStateDTO> = {
        status
    };

    let currentMessageId: number | null = messageId ?? null;

    if (statusText) {
        if (currentMessageId !== null) {
            await bot.editMessageText(statusText, {
                chat_id: chatId,
                message_id: currentMessageId
            });
        } else {
            const message = await bot.sendMessage(chatId, statusText);
            currentMessageId = message.message_id;
        }
    }

    await StatesService.updateState(chatId, dataForUpdate);

    return currentMessageId;
}