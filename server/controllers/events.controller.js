import { createCrudController } from "../factories/controller.factory.js";
import eventsService  from "../services/events.service.js";


const controller = createCrudController({
    service: eventsService,
    messages:{
        getAll: "Events fetched successfully",
        getById: "Events fetched successfully",
        create: "Events created successfully",
        update: "Events updated successfully",
        remove: "Events deleted successfully",
        updateVisibility: "Visibility updated successfully",
        updateSortOrder: "Sort order updated successfully",
    }
})

export const {
    getAll,
    getById,
    create,
    update,
    remove,
    updateVisibility,
    updateSortOrder,
} = controller;