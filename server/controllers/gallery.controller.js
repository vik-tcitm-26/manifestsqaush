import { createCrudController } from "../factories/controller.factory.js";
import galleryService from "../services/gallery.service.js";


const controller = createCrudController({
    services: galleryService,
    messages:{
        getAll: "Gallery fetched successfully",
        getById: "Gallery fetched successfully",
        create: "Gallery created successfully",
        update: "Gallery updated successfully",
        remove: "Gallery deleted successfully",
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