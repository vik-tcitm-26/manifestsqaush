import { Router } from "express";
import validate from "../middleware/validate.middleware.js";
import {
    createClubSchema,
    updateClubSchema,
    visibilitySchema,
    sortOrderSchema
} from "../validations/clubs.validation.js";
import {
    getAll,
    getById,
    create,
    update,
    remove,
    updateVisibility,
    updateSortOrder
} from "../controllers/clubs.controller.js";

const router = Router();
router.get("/", getAll);
router.get("/:id", getById);
router.post("/", validate(createClubSchema), create);
router.put("/:id", validate(updateClubSchema), update);
router.delete("/:id", remove);
router.patch("/:id/visibility", validate(visibilitySchema), updateVisibility);
router.patch("/:id/sort-order", validate(sortOrderSchema), updateSortOrder);

export default router;



// GET     /api/clubs
// GET     /api/clubs/:id

// POST    /api/clubs

// PUT     /api/clubs/:id

// PATCH   /api/clubs/:id/visibility

// PATCH   /api/clubs/:id/sort-order

// DELETE  /api/clubs/:id


// PATCH /api/clubs/club_24c69e36016a40a788cdff1b8a845c50/visibility
// {
//     "visible": false
// }
// PATCH /api/clubs/club_24c69e36016a40a788cdff1b8a845c50/sort-order
// {
//     "sort_order": 10
// }