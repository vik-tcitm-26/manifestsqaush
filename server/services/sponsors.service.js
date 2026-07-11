import { createCrudService } from "../factories/service.factory.js";
import sponsorsRepository from "../repositories/sponsors.repository.js";


const normalize = (data)=>(
    {
        name: data.name?.trim(),
        tier : data.tier?.trim(),
        url: data.url?.trim() || null,
        logo: data.logo?.trim() || null,
        show_ribbon:
    data.show_ribbon === undefined
        ? true
        : data.show_ribbon,
        visible:
                data.visible === undefined
                    ? true
                    : data.visible,
        sort_order: Number(data.sort_order) || 0,
    }
);

export default createCrudService({
    repository: sponsorsRepository,
    entityName:"Sponsors",
    normalize
});