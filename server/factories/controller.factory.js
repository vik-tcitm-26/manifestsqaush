import asyncHandler from "../utils/asyncHandler.js";
import { successResponse } from "../utils/apiResponse.js";

export const createCrudController = ({
    service,
    messages,
    beforeCreate,
    beforeUpdate,
}) => {

    return {

        getAll: asyncHandler(async (req, res) => {

            const result = await service.getAll(req.query);

            return successResponse(
                res,
                result,
                messages.getAll
            );

        }),

        getById: asyncHandler(async (req, res) => {

            const result = await service.getById(
                req.params.id
            );

            return successResponse(
                res,
                result,
                messages.getById
            );

        }),

        create: asyncHandler(async (req, res) => {

            const payload = beforeCreate
                ? beforeCreate(req)
                : req.body;

            const result = await service.create(payload);

            return successResponse(
                res,
                result,
                messages.create,
                201
            );

        }),

        update: asyncHandler(async (req, res) => {

            const payload = beforeUpdate
                ? beforeUpdate(req)
                : req.body;

            const result = await service.update(
                req.params.id,
                payload
            );

            return successResponse(
                res,
                result,
                messages.update
            );

        }),

        remove: asyncHandler(async (req, res) => {

            const result = await service.remove(
                req.params.id
            );

            return successResponse(
                res,
                result,
                messages.remove
            );

        }),

        updateVisibility: asyncHandler(async (req, res) => {

            const result = await service.updateVisibility(
                req.params.id,
                req.body.visible
            );

            return successResponse(
                res,
                result,
                messages.updateVisibility
            );

        }),

        updateSortOrder: asyncHandler(async (req, res) => {

            const result = await service.updateSortOrder(
                req.params.id,
                req.body.sort_order
            );

            return successResponse(
                res,
                result,
                messages.updateSortOrder
            );

        }),

    };

};




// import asyncHandler from "../utils/asyncHandler.js";
// import { successResponse } from "../utils/apiResponse.js";

// export const createCrudController = ({
//     service,
//     messages,
// }) => {

//     return {

//         getAll: asyncHandler(async (req, res) => {

//             const result = await service.getAll(req.query);

//             return successResponse(
//                 res,
//                 result,
//                 messages.getAll
//             );

//         }),

//         getById: asyncHandler(async (req, res) => {

//             const result = await service.getById(
//                 req.params.id
//             );

//             return successResponse(
//                 res,
//                 result,
//                 messages.getById
//             );

//         }),

//         create: asyncHandler(async (req, res) => {

//             const result = await service.create(
//                 req.body
//             );

//             return successResponse(
//                 res,
//                 result,
//                 messages.create,
//                 201
//             );

//         }),

//         update: asyncHandler(async (req, res) => {

//             const result = await service.update(
//                 req.params.id,
//                 req.body
//             );

//             return successResponse(
//                 res,
//                 result,
//                 messages.update
//             );

//         }),

//         remove: asyncHandler(async (req, res) => {

//             const result = await service.remove(
//                 req.params.id
//             );

//             return successResponse(
//                 res,
//                 result,
//                 messages.remove
//             );

//         }),

//         updateVisibility: asyncHandler(async (req, res) => {

//             const result =
//                 await service.updateVisibility(
//                     req.params.id,
//                     req.body.visible
//                 );

//             return successResponse(
//                 res,
//                 result,
//                 messages.updateVisibility
//             );

//         }),

//         updateSortOrder: asyncHandler(async (req, res) => {

//             const result =
//                 await service.updateSortOrder(
//                     req.params.id,
//                     req.body.sort_order
//                 );

//             return successResponse(
//                 res,
//                 result,
//                 messages.updateSortOrder
//             );

//         }),

//     };

// };