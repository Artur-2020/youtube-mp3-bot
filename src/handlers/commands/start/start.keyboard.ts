import TelegramBot from 'node-telegram-bot-api';

export const mainMenuKeyboard: TelegramBot.InlineKeyboardMarkup = {
    inline_keyboard: [
        [
            {
                text: '🎵 Download Audio',
                callback_data: 'menu:audio'
            }
        ],
        [
            {
                text: '👤 My Account',
                callback_data: 'menu:account'
            },
            {
                text: '❓ Help',
                callback_data: 'menu:help'
            },
            {
                "text": '❌ Cancel',
                "callback_data": "menu:cancel"
            }
        ]
    ]
};