
import TelegramBot, { Message } from 'node-telegram-bot-api';
import { DOWNLOAD_STATUS, USER_STATES } from '../constants';

// ========================
// COMMON DATABASE ATTRIBUTES
// ========================

interface DBAttributes {
    id: number;
    createdAt?: Date;
    updatedAt?: Date;
}

// ========================
// STATE
// ========================

export interface CreateStateDTO {
    state: USER_STATES;
    chatId: number;
    status: DOWNLOAD_STATUS;
    generatedAudioCount: number;
}

export interface StateAttributes extends CreateStateDTO, DBAttributes {}

export interface IState extends StateAttributes {}

// ========================
// PLAN
// ========================

export interface PlanAttributes extends DBAttributes {
    name: string;
    monthlyLimit: number;
}

export interface IPlan extends PlanAttributes {}

// ========================
// USER
// ========================

export interface CreateUserDTO {
    chatId: number;
    username?: string | null;
    full_name?: string | null;
    userId: number;
    planId?: number | null;
}

export interface UserAttributes extends CreateUserDTO {
    createdAt?: Date;
    updatedAt?: Date;
}

// User with associations
export interface IUser extends UserAttributes {
    plan: IPlan | null;
    state: IState | null;
}

// ========================
// LOG
// ========================

export interface CreateLogDTO {
    chatId: number;
    message: string;
    type: string;
}

export interface LogAttributes extends CreateLogDTO, DBAttributes {}

export interface ILog extends LogAttributes {}

// ========================
// COMMANDS
// ========================

export interface UpdateStateStatus {
    bot: TelegramBot;
    chatId: number;
    status: DOWNLOAD_STATUS;
    messageId?: number | null;
}

export interface CommandHandlerInput {
    chatId: number;
    bot: TelegramBot;
    user?: IUser;
}

export interface OtherCommandInput extends CommandHandlerInput {
    text: string;
}

export interface MessageHandlerInput {
    message: Message;
    bot: TelegramBot;
    user?: IUser;
}

// ========================
// FILES / VIDEO
// ========================

export interface RemoveTemporaryFilesInput {
    audioPath: string;
    videoPath: string;
}

export interface VideoInfo {
    author: string;
    title: string;
    duration?: string | number;
}

export interface SendAudioInput {
    info: VideoInfo;
    bot: TelegramBot;
    chatId: number;
    audioPath: string;
}
