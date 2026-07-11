import { Router } from "express";
import validate from "../middleware/validate.middleware.js";

import {
    createVideosSchema,
    updateVideosSchema,
    visibilitySchema,
    sortOrderSchema,
} from "../validations/videos.validation.js";

import {
    getAll,
    getById,
    create,
    update,
    remove,
    updateVisibility,
    updateSortOrder,
} from "../controllers/videos.controller.js";
import createUploadFactory from "../factories/upload.factory.js";


const uploadVideos = createUploadFactory({
    type: "videos",
    folder: "training",
    fields: [
        {
            name: "video",
            maxCount: 1,
        },
        {
            name: "thumbnail",
            maxCount: 1,
        },
    ],
});

const router = Router();
router.get("/", getAll);

router.get("/:id", getById);
router.post("/", validate(createVideosSchema), create);
router.put("/:id", validate(updateVideosSchema), update);
router.delete("/:id", remove);
router.patch("/:id/visibility", validate(visibilitySchema), updateVisibility);
router.patch("/:id/sort-order", validate(sortOrderSchema), updateSortOrder);
router.post(
    "/",
    uploadVideos,
    validate(createVideosSchema),
    create
);

export default router;