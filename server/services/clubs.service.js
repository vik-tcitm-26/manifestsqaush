import clubsRepository from "../repositories/clubs.repository.js";
import { createCrudService } from "../factories/service.factory.js";


const normalize = (data) => ( {

        name: data.name?.trim(),

        abbr: data.abbr?.trim(),

        addr: data.addr?.trim() || null,

        phone: data.phone?.trim() || null,

        courts: data.courts?.trim() || null,

        description: data.description?.trim() || null,

        badge: data.badge?.trim() || null,

        website: data.website?.trim() || null,

        visible:
            data.visible === undefined
                ? true
                : data.visible,

        sort_order:
            Number(data.sort_order) || 0,

    }
)

export default createCrudService({
    repository: clubsRepository,
    entityName: "Club",
    normalize
});