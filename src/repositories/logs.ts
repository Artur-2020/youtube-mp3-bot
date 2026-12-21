import { BaseRepository } from './base';
import { LogsModel } from '../models/index';

export default class LogsRepository extends BaseRepository<LogsModel> {
    constructor() {
        super(LogsModel);
    }

}
