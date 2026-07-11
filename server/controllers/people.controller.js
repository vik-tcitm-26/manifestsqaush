import peopleService from "../services/people.service.js";

import { createCrudController } from "../factories/controller.factory.js";

import asyncHandler from "../utils/asyncHandler.js";
import { successResponse } from "../utils/apiResponse.js";

const controller = createCrudController({
    service: peopleService,

    messages: {
        getAll: "People fetched successfully",
        getById: "Person fetched successfully",
        create: "Person created successfully",
        update: "Person updated successfully",
        remove: "Person deleted successfully",
        updateVisibility: "Visibility updated successfully",
        updateSortOrder: "Sort order updated successfully",
    },
});

const getBySection = asyncHandler(async (req, res) => {

    const result =
        await peopleService.getBySection(
            req.params.section
        );

    return successResponse(
        res,
        result,
        "People fetched successfully"
    );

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

export {
    getBySection,
};












// import peopleService from "../services/people.service.js";

// import asyncHandler from "../utils/asyncHandler.js";
// import {
//     successResponse,
// } from "../utils/apiResponse.js";

// export const getAll = asyncHandler(async (req, res) => {

//     const result = await peopleService.getAll(req.query);

//     return successResponse(
//         res,
//         result,
//         "People fetched successfully"
//     );

// });

// export const getById = asyncHandler(async(req, res)=>{
//     const result = await peopleService.getById(req.params.id);

//         return successResponse(
//             res,
//             result,
//             "Person fetched successfully"
//         );
// })

// export const getBySection = asyncHandler(async(req, res)=>{
//      const result = await peopleService.getBySection(
//             req.params.section
//         );

//         return successResponse(
//             res,
//             result,
//             "People fetched successfully"
//         );
// })

// export const create = asyncHandler(async(req, res)=>{
//     const result = await peopleService.create(req.body);

//         return successResponse(
//             res,
//             result,
//             "Person created successfully",
//             201
//         );
// });
// export const update = asyncHandler(async(req, res)=>{
//     const result = await peopleService.update(
//             req.params.id,
//             req.body
//         );

//         return successResponse(
//             res,
//             result,
//             "Person updated successfully"
//         );
// });
// export const remove = asyncHandler(async(req, res)=>{
//     const result = await peopleService.remove(req.params.id);

//         return successResponse(
//             res,
//             result,
//             "Person deleted successfully"
//         );
// });
// export const updateVisibility = asyncHandler(async(req, res)=>{
//     const result = await peopleService.updateVisibility(
//             req.params.id,
//             req.body.visible
//         );

//         return successResponse(
//             res,
//             result,
//             "Visibility updated successfully"
//         );

// });
// export const updateSortOrder = asyncHandler(async(req, res)=>{
//     const result = await peopleService.updateSortOrder(
//             req.params.id,
//             req.body.sort_order
//         );

//         return successResponse(
//             res,
//             result,
//             "Sort order updated successfully"
//         );
// });