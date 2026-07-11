import { createCrudController } from "../factories/controller.factory.js";
import programService from "../services/programs.service.js";


const controller = createCrudController({
    services: programService,
    messages:{
        getAll: "Program fetched successfully",
        getById: "Program fetched successfully",
        create: "Program created successfully",
        update: "Program updated successfully",
        remove: "Program deleted successfully",
        updateVisibility: "Visibility updated successfully",
        updateSortOrder: "Sort order updated successfully",
    }
});

export const {
    getAll,
    getById,
    create,
    update,
    remove,
    updateVisibility,
    updateSortOrder,
} = controller;





























// import programService from '../services/programs.service.js';
// import asyncHandler from '../utils/asyncHandler.js';
// import { successResponse } from '../utils/apiResponse.js';

// export const getAll = asyncHandler(async (req, res) => {

//     const result = await programService.getAll(req.query);
//     return successResponse(
//         res,
//         result,
//         "Programs fetched successfully"
//     );
// });

// export const getById = asyncHandler(async (req, res) => {
//     const result = await programService.getById(req.params.id);
//     return successResponse(
//         res,
//         result,
//         "Program fetched successfully"
//     );
// });

// export const create = asyncHandler(async (req, res) => {
//     const result = await programService.create(req.body);
//     return successResponse(
//         res,
//         result,
//         "Program created successfully"
//     );
// });

// export const update = asyncHandler(async (req, res) => {
//     const result = await programService.update(
//         req.params.id,
//         req.body
//     );
//     return successResponse(
//         res,
//         result,
//         "Program updated successfully"
//     );
// });

// export const remove = asyncHandler(async (req, res) => {
//     const result = await programService.remove(req.params.id);
//     return successResponse(
//         res,
//         result,
//         "Program deleted successfully"
//     );
// });

// export const updateVisibility = asyncHandler(async (req, res) => {
//     const result = await programService.updateVisibility(
//         req.params.id,
//         req.body.visible
//     );
//     return successResponse(
//         res,
//         result,
//         "Program visibility updated successfully"
//     );
// });

// export const updateSortOrder = asyncHandler(async (req, res) => {
//     const result = await programService.updateSortOrder(
//         req.params.id,
//         req.body.sort_order
//     );
//     return successResponse(
//         res,
//         result,
//         "Program sort order updated successfully"
//     );
// });
