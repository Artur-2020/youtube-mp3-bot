"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = default_1;
const constants_1 = require("../constants");
const services_1 = require("../services");
async function default_1({ bot, chatId, status, messageId }) {
    const statusText = constants_1.STATUS_TEXTS[status];
    const dataForUpdate = {
        status
    };
    let currentMessageId = messageId ?? null;
    if (statusText) {
        if (currentMessageId !== null) {
            await bot.editMessageText(statusText, {
                chat_id: chatId,
                message_id: currentMessageId
            });
        }
        else {
            const message = await bot.sendMessage(chatId, statusText);
            currentMessageId = message.message_id;
        }
    }
    await services_1.StatesService.updateState(chatId, dataForUpdate);
    return currentMessageId;
}
