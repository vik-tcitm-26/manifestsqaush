import { Router } from "express";

import validate from "../middleware/validate.middleware.js";

import createRouteUpload from "../factories/routeUpload.factory.js";

import {
    createBlogSchema,
    updateBlogSchema,
    visibilitySchema,
    sortOrderSchema,
} from "../validations/blog.validation.js";

import {
    getAll,
    getById,
    create,
    update,
    remove,
    updateVisibility,
    updateSortOrder,
} from "../controllers/blog.controller.js";

const router = Router();

const blogUpload = createRouteUpload({
    type: "images",
    folder: "blogs",
    fields: [
        "header_img",
        "icon",
    ],
});

router.get("/", getAll);

router.get("/:id", getById);

router.post(
    "/",
    ...blogUpload,
    validate(createBlogSchema),
    create
);

router.put(
    "/:id",
    ...blogUpload,
    validate(updateBlogSchema),
    update
);

router.delete("/:id", remove);

router.patch(
    "/:id/visibility",
    validate(visibilitySchema),
    updateVisibility
);

router.patch(
    "/:id/sort-order",
    validate(sortOrderSchema),
    updateSortOrder
);

export default router;









// router.post(
//     "/",
//     uploadBlog,
//     extractUpload([
//         "header_img",
//         "icon",
//     ]),
//     validate(createBlogSchema),
//     create
// );



// import { Router } from "express";
// import validate from "../middleware/validate.middleware.js";

// import {
//     createBlogSchema,
//     updateBlogSchema,
//     visibilitySchema,
//     sortOrderSchema,
// } from "../validations/blog.validation.js";

// import {
//     getAll,
//     getById,
//     create,
//     update,
//     remove,
//     updateVisibility,
//     updateSortOrder,
// } from "../controllers/blog.controller.js";
// import createUpload from "../middleware/upload.middleware.js";
// import createUploadFactory from "../factories/upload.factory.js";
// import extractUpload from "../middleware/extractUpload.middleware.js";



// const uploadBlog = createUploadFactory({
//     type: "images",
//     folder: "blogs",
//     fields: [
//         {
//             name: "header_img",
//             maxCount: 1,
//         },
//         {
//             name: "icon",
//             maxCount: 1,
//         },
//     ],
// });
// const router = Router();

// router.get("/", getAll);

// router.get("/:id", getById);

// router.post(
//     "/",

//     uploadBlog,

//     (req, res, next) => {

//         req.body.icon =
//             req.files.icon?.[0]?.filename;

//         req.body.header_img =
//             req.files.header_img?.[0]?.filename;

//         next();

//     },

//     validate(createBlogSchema),

//     create
// );

// router.put(
//     "/:id",
//     validate(updateBlogSchema),
//     update
// );

// router.delete("/:id", remove);

// router.patch(
//     "/:id/visibility",
//     validate(visibilitySchema),
//     updateVisibility
// );

// router.patch(
//     "/:id/sort-order",
//     validate(sortOrderSchema),
//     updateSortOrder
// );

// export default router;


// router.post(
//     "/",
//     uploadBlog,
//     extractUpload(
//         [
//             "header_img",
//             "icon",
//         ],
//         {
//             storeAs: "relativePath",
//         }
//     ),
//     validate(createBlogSchema),
//     create
// );

// router.post(
//     "/",
//     uploadBlog,
//     validate(createBlogSchema),
//     create
// );


// router.get("/", getAll);

// router.get("/:id", getById);

// router.post(
//     "/",
//     validate(createBlogSchema),
//     create
// );

// router.put(
//     "/:id",
//     validate(updateBlogSchema),
//     update
// );

// router.delete("/:id", remove);

// router.patch(
//     "/:id/visibility",
//     validate(visibilitySchema),
//     updateVisibility
// );

// router.patch(
//     "/:id/sort-order",
//     validate(sortOrderSchema),
//     updateSortOrder
// );
// router.post(
//     "/",
//     uploadBlog,
//     validate(createBlogSchema),
//     create
// );

// export default router;


// const upload = createUpload({
//     type: "images",
//     folder: "blogs",
// });

// router.post(
//     "/",
//     upload.fields([
//         {
//             name: "header_img",
//             maxCount: 1,
//         },
//         {
//             name: "icon",
//             maxCount: 1,
//         },
//     ]),
//     validate(createBlogSchema),
//     create
// );




// import { Router } from "express";
// import validate from "../middleware/validate.middleware.js";
// import {
//     ccreateBlogSchema,
//     updateBlogSchema,
//     visibilitySchema,
//     sortOrderSchema
// } from "../validations/blog.validation.js";
// import {
//     getAll,
//     getById,
//     create,
//     update,
//     remove,
//     updateVisibility,
//     updateSortOrder
// } from "../controllers/blogs.controller.js";

// const router = Router();
// router.get("/", getAll);
// router.get("/:id", getById);
// router.post("/", validate(createBlogSchema), create);
// router.put("/:id", validate(updateBlogSchema), update);
// router.delete("/:id", remove);
// router.patch("/:id/visibility", validate(visibilitySchema), updateVisibility);
// router.patch("/:id/sort-order", validate(sortOrderSchema), updateSortOrder);


// export default router;