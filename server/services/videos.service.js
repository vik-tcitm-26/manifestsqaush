import { createCrudService } from "../factories/service.factory.js";
import videosRepository from "../repositories/videos.repository.js";


const normalize = (data)=>(
    {
        ytid: data.ytid?.trim(),

        title: data.title?.trim(),

        description: data.description?.trim() || null,

        cat: data.cat?.trim() || null,

        credits: data.credits?.trim() || null,

        visible:
            data.visible === undefined
                ? true
                : data.visible,

        // sort_order:
        //     Number(data.sort_order) || 0,
        sort_order:
                Number(data.sort_order ?? 0),
    }
);

export default createCrudService({
    repository: videosRepository,
    entityName: "Videos",
    normalize
});