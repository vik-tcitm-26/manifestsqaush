import peopleRepository from "../repositories/people.repository.js";
import { createCrudService } from "../factories/service.factory.js";
import normalizePeople from "../normalizers/people.normalizer.js";

// const normalize = (data) => ({
//     section: data.section?.trim(),
//     name: data.name?.trim(),
//     role: data.role?.trim() || null,
//     loc: data.loc?.trim() || null,
//     bio: data.bio?.trim() || null,
//     photo_src: data.photo_src || null,
//     photo_key: data.photo_key || null,
//     rating: data.rating || null,
//     achievement: data.achievement?.trim() || null,
//     tags: Array.isArray(data.tags)
//         ? data.tags
//         : [],
//     visible:
//         data.visible === undefined
//             ? true
//             : data.visible,
//     sort_order:
//         Number(data.sort_order) || 0,
// });

const peopleService ={
    ...createCrudService({
    repository: peopleRepository,
    entityName: "Person",
    normalize: normalizePeople,
}),
getBySection(section){
    return peopleRepository.getBySection(section);
}
} 

export default peopleService;


// const peopleService = createCrudService({
//     repository: peopleRepository,
//     entityName: "Person",
//     normalize: normalizePeople,
// });

// const getBySection = async (section) => {
//     return peopleRepository.getBySection(section);
// };

// export default {
//     ...peopleService,
//     getBySection,
// };

// import peopleRepository from "../repositories/people.repository.js";
// import ApiError from "../utils/createApiError.js";


// const getAll = async (query) => {
//     return await peopleRepository.getAll(query);
// };
// const getById = async(id)=>{
//     const person = await peopleRepository.findById(id);
//         if (!person) {
//             throw new ApiError(404, "Person not found");
//         }
//         return person;
// }
// const create = async (data) => {
//     const payload = normalize(data);
//     return await peopleRepository.create(payload);
// };
// const getBySection = async(section)=>{
//     return await peopleRepository.getBySection(section);
// };

// const update = async(id,data)=>{
//     const exists = await peopleRepository.exists(id);
//         if (!exists) {
//             throw new ApiError(404, "Person not found");
//         }
//         const payload = normalize(data);
//         return await peopleRepository.update(id, payload);
// };

// const remove = async(id)=>{
//     const exists = await peopleRepository.exists(id);
//         if (!exists) {
//             throw new ApiError(404, "Person not found");
//         }
//         return await peopleRepository.delete(id);
// };

// const updateVisibility = async(id, visible)=>{
//     const exists = await peopleRepository.exists(id);
//         if (!exists) {
//             throw new ApiError(404, "Person not found");
//         }
//         return await peopleRepository.updateVisibility(id, visible);
// };

// const updateSortOrder= async(id, sortOrder)=>{
//     const exists = await peopleRepository.exists(id);
//         if (!exists) {
//             throw new ApiError(404, "Person not found");
//         }
//         // return await peopleRepository.updateSortOrder(id, sortOrder);
//         return peopleRepository.updateSortOrder(id, sortOrder);
// };

// const normalize = (data)=>{
//         return {
//             section: data.section?.trim(),
//             name: data.name?.trim(),
//             role: data.role?.trim() || null,
//             loc: data.loc?.trim() || null,
//             bio: data.bio?.trim() || null,
//             photo_src: data.photo_src || null,
//             photo_key: data.photo_key || null,
//             rating: data.rating || null,
//             achievement: data.achievement?.trim() || null,
//             tags: Array.isArray(data.tags)
//                 ? data.tags
//                 : [],
//             visible:
//                 data.visible === undefined
//                     ? true
//                     : data.visible,
//             sort_order:
//                 Number(data.sort_order) || 0,
//     };
// }
// export default {
//     getAll,
//     create,
//     update,
//     remove,
//     getById,
//     getBySection,
//     updateVisibility,
//     updateSortOrder,
// };