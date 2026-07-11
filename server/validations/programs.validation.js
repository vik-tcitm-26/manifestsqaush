import { z } from "zod";

export const createProgramsSchema = z.object({

    num: z.string()
        .trim()
        .min(1, "Program number is required")
        .max(8),

    title: z.string()
        .trim()
        .min(2, "Title must be at least 2 characters")
        .max(256),

    eyebrow: z.string()
        .trim()
        .max(256)
        .nullable()
        .optional(),

    description: z.string()
        .trim()
        .nullable()
        .optional(),

    pills: z.array(z.string()).optional(),

    visible: z.boolean().optional(),

    sort_order: z.number()
        .int()
        .optional(),

});

export const updateProgramsSchema =
    createProgramsSchema.partial();

export const visibilitySchema = z.object({
    visible: z.boolean(),
});

export const sortOrderSchema = z.object({
    sort_order: z.number().int(),
});