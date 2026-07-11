import { z } from "zod";

export const createSponsorsSchema = z.object({

    name: z
        .string()
        .trim()
        .min(2, "Name must be at least 2 characters")
        .max(256),

    tier: z
        .string()
        .trim()
        .max(128)
        .optional(),

    url: z
        .string()
        .trim()
        .url("Invalid URL")
        .max(512)
        .nullable()
        .optional(),

    logo: z
        .string()
        .trim()
        .nullable()
        .optional(),

    visible: z
        .boolean()
        .optional(),

    show_ribbon: z
        .boolean()
        .optional(),

    sort_order: z
        .number()
        .int()
        .optional(),

});

export const updateSponsorsSchema =
    createSponsorsSchema.partial();

export const visibilitySchema = z.object({
    visible: z.boolean(),
});

export const sortOrderSchema = z.object({
    sort_order: z.number().int(),
});