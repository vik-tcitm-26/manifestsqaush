import { Router } from "express";

import validate from "../middleware/validate.middleware.js";

import {
    createProgramsSchema,
    updateProgramsSchema,
    visibilitySchema,
    sortOrderSchema,
} from "../validations/programs.validation.js";

import {
    getAll,
    getById,
    create,
    update,
    remove,
    updateVisibility,
    updateSortOrder,
} from "../controllers/programs.controller.js";

const router = Router();

router.get("/", getAll);

router.get("/:id", getById);

router.post(
    "/",
    validate(createProgramsSchema),
    create
);

router.put(
    "/:id",
    validate(updateProgramsSchema),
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

export default router;


// import { Router } from "express";

// import validate from "../middleware/validate.middleware.js";

// import {
//     createProgramsSchema,
//     updateProgramsSchema,
//     visibilitySchema,
//     sortOrderSchema
// } from "../validations/programs.validation.js";

// import {
//     getAll,
//     getById,
//     create,
//     update,
//     remove,
//     updateVisibility,
//     updateSortOrder
// } from "../controllers/programs.controllers.js";

// const router = Router();

// router.get("/", getAll);
// router.get("/:id",getById);
// router.post("/:id",validate(visibilitySchema));
// router.put("/:id",validate(updateProgramsSchema));
// router.patch("/:id/sort-order",validate(sortOrderSchema));
// router.delete("/:id",remove)

// export default router;