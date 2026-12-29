"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const index_1 = require("../repositories/index");
class PlanService {
    constructor(repository) {
        this.repository = repository;
    }
}
// Exporting a reusable instance of PlanService with a repository
const planRepository = new index_1.PlansRepository();
exports.default = new PlanService(planRepository);
