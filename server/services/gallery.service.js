import { createCrudService } from "../factories/service.factory.js";
import galleryRepository from "../repositories/gallery.repository.js";


const normalize = (data)=>({
    title: data.title?.trim() || null,
        caption: data.caption?.trim() || null,
        cat: data.cat?.trim() || null,
        src: data.src?.trim() || null,
        visible:
                data.visible === undefined
                    ? true
                    : data.visible,
        sort_order: Number(data.sort_order) || 0,
})

export default createCrudService({
    repository: galleryRepository,
    entityName: "Gallery",
    normalize
});
//     return await galleryRepository.getAll(query);
// }

// const getById = async(id)=>{
//     const gallery = await galleryRepository.findById(id);
//         if (!gallery) {
//             throw new ApiError(404, "Gallery not found");
//         }
//         return gallery;
// };

// const create = async (data) => {
//     const payload = normalize(data);
//     return await galleryRepository.create(payload);
// };

// const update = async(id,data)=>{
//     const exists = await galleryRepository.exists(id);
//         if (!exists) {
//             throw new ApiError(404, "Gallery not found");
//         }
//         const payload = normalize(data);
//         return await galleryRepository.update(id, payload);
// };

// const remove = async(id)=>{
//     const exists = await galleryRepository.exists(id);
//         if (!exists) {
//             throw new ApiError(404, "Gallery not found");
//         }
//         return await galleryRepository.remove(id);
// };

// const updateVisibility = async(id, visible)=>{
//     const exists = await galleryRepository.exists(id);
//         if (!exists) {
//             throw new ApiError(404, "Gallery not found");
//         }
//         return await galleryRepository.updateVisibility(id, visible);
// };

// const updateSortOrder= async(id, sortOrder)=>{
//     const exists = await galleryRepository.exists(id);
//         if (!exists) {
//             throw new ApiError(404, "Gallery not found");
//         }
//         return await galleryRepository.updateSortOrder(id, sortOrder);
// };

// const normalize = (data) => {

//     return {
//         title: data.title?.trim() || null,
//         caption: data.caption?.trim() || null,
//         cat: data.cat?.trim() || null,
//         src: data.src?.trim() || null,
//         visible:
//                 data.visible === undefined
//                     ? true
//                     : data.visible,
//         sort_order: Number(data.sort_order) || 0,
//     };
// }

// export default {
//     getAll,
//     getById,
//     create,
//     update,
//     remove,
//     updateVisibility,
//     updateSortOrder,
// };