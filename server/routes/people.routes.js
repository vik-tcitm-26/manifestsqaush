import { Router } from "express";

import validate from "../middleware/validate.middleware.js";
import extractUpload from "../middleware/extractUpload.middleware.js";

import {
    createPersonSchema,
    updatePersonSchema,
    visibilitySchema,
    sortOrderSchema,
} from "../validations/people.validation.js";

import {
    getAll,
    getById,
    getBySection,
    create,
    update,
    remove,
    updateVisibility,
    updateSortOrder,
} from "../controllers/people.controller.js";

import createUploadFactory from "../factories/upload.factory.js";

const uploadPeople = createUploadFactory({
    type: "images",
    folder: "people",
    fields: [
        {
            name: "photo_src",
            maxCount: 1,
        },
    ],
});

const router = Router();

router.get("/", getAll);

router.get("/section/:section", getBySection);

router.get("/:id", getById);

router.post(
    "/",
    uploadPeople,
    extractUpload(["photo_src"]),
    validate(createPersonSchema),
    create
);

router.put(
    "/:id",
    uploadPeople,
    extractUpload(["photo_src"]),
    validate(updatePersonSchema),
    update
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

router.delete("/:id", remove);

export default router;