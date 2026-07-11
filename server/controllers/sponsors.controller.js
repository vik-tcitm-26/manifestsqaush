import { createCrudController } from "../factories/controller.factory.js";
import sponsorsService from "../services/sponsors.service.js";


const controller = createCrudController({
    services: sponsorsService,
    messages:{
        getAll: "Sponsors fetched successfully",
        getById: "Sponsors fetched successfully",
        create: "Sponsors created successfully",
        update: "Sponsors updated successfully",
        remove: "Sponsors deleted successfully",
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



// import sponsorsService from "../services/sponsors.service.js";
// import asyncHandler from "../utils/asyncHandler.js";
// import { successResponse } from "../utils/apiResponse.js";

// export const getAll = asyncHandler(
//     async (req, res)=>{
//         const result = await sponsorsService.getAll(req.query);
//         return successResponse(
//             res,result,"Sponsors fetched successfully"
//         )
//     }
// );

// export const getById = asyncHandler(
//     async (req, res)=>{
//         const result = await sponsorsService.getById(req.params.id);
//         return successResponse(
//             res,result,"Sponsors fetched successfully"
//         )
//     }
// )

// export const create = asyncHandler(async (req, res) => {
//     const result = await sponsorsService.create(req.body);
//     return successResponse(
//         res,
//         result,
//         "Sponsors created successfully"
//     );
// });

// export const update = asyncHandler(async (req, res) => {
//     const result = await sponsorsService.update(
//         req.params.id,
//         req.body
//     );
//     return successResponse(
//         res,
//         result,
//         "Sponsors updated successfully"
//     );
// });

// export const remove = asyncHandler(async (req, res) => {
//     const result = await sponsorsService.remove(req.params.id);
//     return successResponse(
//         res,
//         result,
//         "Sponsors deleted successfully"
//     );
// });

// export const updateVisibility = asyncHandler(async (req, res) => {
//     const result = await sponsorsService.updateVisibility(
//         req.params.id,
//         req.body.visible
//     );
//     return successResponse(
//         res,
//         result,
//         "Sponsors visibility updated successfully"
//     );
// });

// export const updateSortOrder = asyncHandler(async (req, res) => {
//     const result = await sponsorsService.updateSortOrder(
//         req.params.id,
//         req.body.sort_order
//     );
//     return successResponse(
//         res,
//         result,
//         "Sponsors sort order updated successfully"
//     );
// });