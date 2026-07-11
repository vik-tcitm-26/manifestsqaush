import { Router } from "express";
import validate from "../middleware/validate.middleware.js";

import {
    createGallerySchema,
    updateGallerySchema,
    visibilitySchema,
    sortOrderSchema,
} from "../validations/gallery.validation.js";

import {
    getAll,
    getById,
    create,
    update,
    remove,
    updateVisibility,
    updateSortOrder,
} from "../controllers/gallery.controller.js";
import createUploadFactory from "../factories/upload.factory.js";
import createRouteUpload from "../factories/routeUpload.factory.js";



const galleryUpload = createRouteUpload({
    type: "images",
    folder: "gallery",
    fields: [
        "src",
    ],
});

// const uploadGallery = createUploadFactory({
//     type: "images",
//     folder: "gallery",
//     fields: [
//         {
//             name: "image",
//             maxCount: 1,
//         },
//     ],
// });

const router = Router();

router.get("/", getAll);

router.get("/:id", getById);

router.post(
    "/",
    ...galleryUpload,
    validate(createGallerySchema),
    create
);

router.put(
    "/:id",
    ...galleryUpload,
    validate(updateGallerySchema),
    update
);

router.delete(
    "/:id",
    remove
);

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

// router.post(
//     "/",
//     uploadGallery,
//     validate(createGallerySchema),
//     create
// );

export default router;


// import * as galleryController from "../controllers/gallery.controller.js";

// router.get("/", galleryController.getAll);
// router.get("/:id", galleryController.getById);
// router.post("/", galleryController.create);
// router.put("/:id", galleryController.update);
// router.delete("/:id", galleryController.remove);
// router.patch("/:id/visibility", galleryController.updateVisibility);
// router.patch("/:id/sort-order", galleryController.updateSortOrder);
