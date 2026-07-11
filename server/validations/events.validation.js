import { z } from "zod";

export const createEventsSchema = z.object({
    title: z
        .string()
        .trim()
        .min(2, "Event title must be at least 2 characters")
        .max(128),

    venue: z
        .string()
        .trim()
        .min(2)
        .max(128),

    day_label: z
        .string()
        .trim()
        .min(2)
        .max(32),

    time_label: z
        .string()
        .trim()
        .min(2)
        .max(32),

    // status: z
    //     .string()
    //     .trim()
    //     .min(2)
    //     .max(32),
    status: z.enum([
    "register",
    "notify",
    "closed",
    "past"
]),

    btn_text: z
        .string()
        .trim()
        .min(2)
        .max(64),
    meta: z
        .string()
        .trim()
        .nullable()
        .optional(),
    freq_label: z
        .string()
        .trim()
        .nullable()
        .optional(),
    // event_date: z
    //     .string()
    //     .trim()
    //     .nullable()
    //     .optional(),
    event_date: z.string().datetime().nullable().optional(),
    // event_date: z.coerce.date().optional().nullable(),
    loc_short: z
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

export const updateEventsSchema =
    createEventsSchema.partial();

export const visibilitySchema = z.object({
    visible: z.boolean()
});

export const sortOrderSchema = z.object({
    sort_order: z.number().int()
});