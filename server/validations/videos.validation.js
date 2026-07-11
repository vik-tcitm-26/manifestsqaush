import { z } from "zod";

export const createVideosSchema = z.object({

    ytid: z
        .string()
        .trim()
        .min(2, "YouTube ID must be at least 2 characters")
        .max(32),

    title: z
        .string()
        .trim()
        .min(2, "Title must be at least 2 characters")
        .max(512),

    description: z
        .string()
        .trim()
        .nullable()
        .optional(),

    cat: z
        .string()
        .trim()
        .min(2)
        .max(64),

    credits: z
        .string()
        .trim()
        .max(128)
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

export const updateVideosSchema =
    createVideosSchema.partial();

export const visibilitySchema = z.object({
    visible: z.boolean(),
});

export const sortOrderSchema = z.object({
    sort_order: z.number().int(),
});