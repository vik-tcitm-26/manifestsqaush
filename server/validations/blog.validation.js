import { z } from "zod";

export const createBlogSchema = z.object({
    cat: z
        .string()
        .trim()
        .min(2, "Event category must be at least 2 characters")
        .max(128),

    icon: z.string().trim().min(2).max(512),
    title: z
        .string()
        .trim()
        .min(2, "Event title must be at least 2 characters")
        .max(128),
    teaser: z
        .string()
        .trim()
        .min(2)
        .max(256),
    body: z
        .string()
        .trim()
        .min(2)
        .max(2048),
    header_img: z.string().trim().max(512).nullable().optional(),
    read_min: z
        .number()
        .int()
        .optional(),
    visible: z
        .boolean()
        .optional(),
    featured: z
            .boolean()
            .optional(),
    publish_date:z
        .string()
        .trim()
        .nullable()
        .optional(),
    sort_order: z
        .number()
        .int()
        .optional(),

});

export const updateBlogSchema =
    createBlogSchema.partial();

export const visibilitySchema = z.object({
    visible: z.boolean()
});

export const sortOrderSchema = z.object({
    sort_order: z.number().int()
});