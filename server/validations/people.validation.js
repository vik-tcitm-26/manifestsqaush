import { z } from "zod";

export const createPersonSchema = z.object({

    section: z.enum([
        "founding",
        "coaches",
        "volunteers"
    ]),

    name: z.string()
        .trim()
        .min(2, "Name must be at least 2 characters")
        .max(128),

    role: z.string().trim().nullable().optional(),

    loc: z.string().trim().nullable().optional(),

    bio: z.string().trim().nullable().optional(),

    photo_src: z.string().nullable().optional(),

    photo_key: z.string().nullable().optional(),

    rating: z.string().nullable().optional(),

    achievement: z.string().trim().nullable().optional(),

    visible: z.boolean().optional(),

    sort_order: z.number().int().optional(),

    tags: z.array(z.string()).optional()
});

export const updatePersonSchema = createPersonSchema.partial();

export const visibilitySchema = z.object({
    visible: z.boolean()
});

export const sortOrderSchema = z.object({
    sort_order: z.number().int()
});


// import { z } from "zod";

// export const createPersonSchema = z.object({

//     section: z.enum([
//         "founding",
//         "coaches",
//         "volunteers"
//     ]),

//     name: z
//         .string()
//         .trim()
//         .min(2, "Name must be at least 2 characters")
//         .max(128),

//     role: z.string().trim().optional(),

//     loc: z.string().trim().optional(),

//     bio: z.string().trim().optional(),

//     photo_src: z.string().optional(),

//     photo_key: z.string().optional(),

//     rating: z.string().optional(),

//     achievement: z.string().trim().optional(),

//     visible: z.boolean().optional(),

//     sort_order: z.number().int().optional(),

//     tags: z.array(z.string()).optional()

// });

// export const updatePersonSchema = createPersonSchema.partial();

// export const visibilitySchema = z.object({
//     visible: z.boolean()
// });

// export const sortOrderSchema = z.object({
//     sort_order: z.number().int()
// });