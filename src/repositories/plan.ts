import { BaseRepository } from './base';
import { PlanModel } from '../models/index';

export default class PlanRepository extends BaseRepository<PlanModel> {
    constructor() {
        super(PlanModel);
    }

}
