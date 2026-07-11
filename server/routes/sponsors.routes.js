import { Router } from "express";
import validate from "../middleware/validate.middleware.js";

import {
    createSponsorsSchema,
    updateSponsorsSchema,
    visibilitySchema,
    sortOrderSchema
} from "../validations/sponsors.validation.js"


import { getAll,getById,create,update,updateVisibility,updateSortOrder,remove, } from "../controllers/sponsors.controller.js";
import createUploadFactory from "../factories/upload.factory.js";

const uploadSponsors = createUploadFactory({
    type: "images",
    folder: "sponsors",
    fields: [
        {
            name: "logo",
            maxCount: 1,
        },
    ],
});



const router = Router();

router.get("/", getAll);

router.get("/:id", getById);

router.post(
    "/",
    validate(createSponsorsSchema),
    create
);

router.put(
    "/:id",
    validate(updateSponsorsSchema),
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

router.post(
    "/",
    uploadSponsors,
    validate(createSponsorsSchema),
    create
);


export default router;