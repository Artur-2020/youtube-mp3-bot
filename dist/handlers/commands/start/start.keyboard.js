"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mainMenuKeyboard = void 0;
exports.mainMenuKeyboard = {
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
