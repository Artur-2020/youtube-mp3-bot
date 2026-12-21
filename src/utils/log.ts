import {LogsService} from '../services';
import {CreateLogDTO} from "../interfaces";

/**
 * Function for create beautiful log
 * @param data
 */
export default function LOG(data: CreateLogDTO) {
    LogsService.LOG(data);

}