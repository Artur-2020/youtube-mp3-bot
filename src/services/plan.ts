import { PlansRepository } from '../repositories/index';

class PlanService {
    private repository: PlansRepository;

    constructor(repository: PlansRepository) {
        this.repository = repository;
    }
}

// Exporting a reusable instance of PlanService with a repository
const planRepository = new PlansRepository();

export default new PlanService(planRepository);
