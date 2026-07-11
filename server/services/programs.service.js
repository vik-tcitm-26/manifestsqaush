import { createCrudService } from '../factories/service.factory.js';
import programRepository from '../repositories/programs.repository.js';


const normalize = (data) => (
    {
        num: data.num?.trim(),
        title: data.title?.trim(),
        eyebrow: data.eyebrow?.trim() || null,
        description: data.description?.trim() || null,
        pills: Array.isArray(data.pills)
            ? data.pills
            : [],

        visible:
            data.visible === undefined
                ? true
                : data.visible,

        sort_order:
            Number(data.sort_order) || 0,
    }
);

export default createCrudService({
    repository: programRepository,
    entityName:"Program",
    normalize
});