import clubsService  from "../services/clubs.service.js";
import { createCrudController } from "../factories/controller.factory.js";

const controller = createCrudController({
    service: clubsService,

    messages:{
        getAll: "Clubs fetched successfully",
        getById: "Clubs fetched successfully",
        create: "Clubs created successfully",
        update: "Clubs updated successfully",
        remove: "Clubs deleted successfully",
        updateVisibility: "Visibility updated successfully",
        updateSortOrder: "Sort order updated successfully",
    }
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