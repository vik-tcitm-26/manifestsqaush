import { z } from "zod";

export const createClubSchema = z.object({
    name: z
        .string()
        .trim()
        .min(2, "Club name must be at least 2 characters")
        .max(128),

    abbr: z
        .string()
        .trim()
        .min(2)
        .max(16),

    addr: z
        .string()
        .trim()
        .nullable()
        .optional(),

    phone: z
        .string()
        .trim()
        .nullable()
        .optional(),

    courts: z
        .string()
        .trim()
        .nullable()
        .optional(),

    description: z
        .string()
        .trim()
        .nullable()
        .optional(),

    badge: z
        .string()
        .trim()
        .nullable()
        .optional(),

    website: z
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
        .optional()

});

export const updateClubSchema =
    createClubSchema.partial();

export const visibilitySchema = z.object({
    visible: z.boolean()
});

export const sortOrderSchema = z.object({
    sort_order: z.number().int()
});