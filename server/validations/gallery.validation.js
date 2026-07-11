import { z } from "zod";

export const createGallerySchema = z.object({

    title: z
        .string()
        .trim()
        .min(2, "Title must be at least 2 characters")
        .max(256),

    caption: z
        .string()
        .trim()
        .max(500)
        .nullable()
        .optional(),

    cat: z
        .string()
        .trim()
        .max(64)
        .nullable()
        .optional(),

    src: z
        .string()
        .trim()
        .nullable()
        .optional(),

    visible: z
        .boolean()
        .optional(),

    sort_order: z
        .number()
        .int()
        .optional(),

});

export const updateGallerySchema =
    createGallerySchema.partial();

export const visibilitySchema = z.object({
    visible: z.boolean(),
});

export const sortOrderSchema = z.object({
    sort_order: z.number().int(),
});