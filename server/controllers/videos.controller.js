import { createCrudController } from "../factories/controller.factory.js";
import videosService from "../services/videos.service.js";


const controller = createCrudController({
    services: videosService,
    messages:{
        getAll: "Videos fetched successfully",
        getById: "Videos fetched successfully",
        create: "Videos created successfully",
        update: "Videos updated successfully",
        remove: "Videos deleted successfully",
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



// import videosService from "../services/videos.service.js";
// import asyncHandler from "../utils/asyncHandler.js";
// import { successResponse } from "../utils/apiResponse.js";

// export const getAll = asyncHandler(async (req, res) => {

//     const result = await videosService.getAll(req.query);

//     return successResponse(
//         res,
//         result,
//         "Videos fetched successfully"
//     );

// });

// export const getById = asyncHandler(async (req, res) => {

//     const result = await videosService.getById(req.params.id);

//     return successResponse(
//         res,
//         result,
//         "Video fetched successfully"
//     );

// });

// export const create = asyncHandler(async (req, res) => {

//     const result = await videosService.create(req.body);

//     return successResponse(
//         res,
//         result,
//         "Video created successfully",
//         201
//     );

// });

// export const update = asyncHandler(async (req, res) => {

//     const result = await videosService.update(
//         req.params.id,
//         req.body
//     );

//     return successResponse(
//         res,
//         result,
//         "Video updated successfully"
//     );

// });

// export const remove = asyncHandler(async (req, res) => {

//     const result = await videosService.remove(req.params.id);

//     return successResponse(
//         res,
//         result,
//         "Video removed successfully"
//     );

// });

// export const updateVisibility = asyncHandler(async (req, res) => {

//     const result = await videosService.updateVisibility(
//         req.params.id,
//         req.body.visible
//     );

//     return successResponse(
//         res,
//         result,
//         "Video visibility updated successfully"
//     );

// });

// export const updateSortOrder = asyncHandler(async (req, res) => {

//     const result = await videosService.updateSortOrder(
//         req.params.id,
//         req.body.sort_order
//     );

//     return successResponse(
//         res,
//         result,
//         "Video sort order updated successfully"
//     );

// });