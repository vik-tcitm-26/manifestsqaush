import blogService from "../services/blog.service.js";

import { createCrudController } from "../factories/controller.factory.js";

import extractUploadedFiles from "../utils/extractUploadedFiles.js";

const controller = createCrudController({

    service: blogService,

    messages: {
        getAll: "Blogs fetched successfully",
        getById: "Blog fetched successfully",
        create: "Blog created successfully",
        update: "Blog updated successfully",
        remove: "Blog deleted successfully",
        updateVisibility: "Visibility updated successfully",
        updateSortOrder: "Sort order updated successfully",
    },

    beforeCreate: (req) =>
    extractUploadedFiles(
        req,
        ["header_img", "icon"]
    ),

beforeUpdate: (req) =>
    extractUploadedFiles(
        req,
        ["header_img", "icon"]
    ),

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






//     beforeCreate: (req) =>
//     extractUploadedFiles(
//         req,
//         ["header_img", "icon"],
//         {
//             storeAs: "relativePath",
//         }
//     ),

// beforeUpdate: (req) =>
//     extractUploadedFiles(
//         req,
//         ["header_img", "icon"],
//         {
//             storeAs: "relativePath",
//         }
//     ),



// import blogService from "../services/blog.service.js";

// import { createCrudController } from "../factories/controller.factory.js";

// const controller = createCrudController({
//     service: blogService,

//     messages: {
//         getAll: "Blogs fetched successfully",
//         getById: "Blog fetched successfully",
//         create: "Blog created successfully",
//         update: "Blog updated successfully",
//         remove: "Blog deleted successfully",
//         updateVisibility: "Visibility updated successfully",
//         updateSortOrder: "Sort order updated successfully",
//     },
// });

