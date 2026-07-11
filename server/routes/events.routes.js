import { Router } from "express";

import validate from "../middleware/validate.middleware.js";

import createRouteUpload from "../factories/routeUpload.factory.js";

import {
    createEventsSchema,
    updateEventsSchema,
    visibilitySchema,
    sortOrderSchema,
} from "../validations/events.validation.js";

import {
    getAll,
    getById,
    create,
    update,
    remove,
    updateVisibility,
    updateSortOrder,
} from "../controllers/events.controller.js";

const router = Router();

const eventsUpload = createRouteUpload({
    type: "images",
    folder: "events",
    fields: [
        "banner_img",
        "poster_img",
    ],
});

router.get("/", getAll);

router.get("/:id", getById);

router.post(
    "/",
    ...eventsUpload,
    validate(createEventsSchema),
    create
);

router.put(
    "/:id",
    ...eventsUpload,
    validate(updateEventsSchema),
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