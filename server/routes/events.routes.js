import { Router } from "express";

import validate from "../middleware/validate.middleware.js";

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

router.get("/", getAll);
router.get("/:id", getById);

router.post(
    "/",
    validate(createEventsSchema),
    create
);

router.put(
    "/:id",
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