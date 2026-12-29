"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = LOG;
const services_1 = require("../services");
/**
 * Function for create beautiful log
 * @param data
 */
function LOG(data) {
    services_1.LogsService.LOG(data);
}
