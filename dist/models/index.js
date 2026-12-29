"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlanModel = exports.LogsModel = exports.UsersModel = exports.StatesModel = void 0;
const associations_1 = require("./associations");
(0, associations_1.setupAssociations)();
var state_1 = require("./state");
Object.defineProperty(exports, "StatesModel", { enumerable: true, get: function () { return __importDefault(state_1).default; } });
var user_1 = require("./user");
Object.defineProperty(exports, "UsersModel", { enumerable: true, get: function () { return __importDefault(user_1).default; } });
var log_1 = require("./log");
Object.defineProperty(exports, "LogsModel", { enumerable: true, get: function () { return __importDefault(log_1).default; } });
var plan_1 = require("./plan");
Object.defineProperty(exports, "PlanModel", { enumerable: true, get: function () { return __importDefault(plan_1).default; } });
