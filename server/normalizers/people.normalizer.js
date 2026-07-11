import {
    trim,
    booleanDefault,
    numberDefault,
    stringArray,
} from "../utils/normalizer.js";

const normalizePeople = (data) => ({
    section: trim(data.section),
    name: trim(data.name),
    role: trim(data.role),
    loc: trim(data.loc),
    bio: trim(data.bio),
    achievement: trim(data.achievement),

    photo_src: data.photo_src || null,
    photo_key: data.photo_key || null,

    rating: data.rating || null,

    tags: stringArray(data.tags),

    visible: booleanDefault(data.visible),

    sort_order: numberDefault(data.sort_order),
});

export default normalizePeople;



// const normalizePeople = (data) => ({
//     section: data.section?.trim(),

//     name: data.name?.trim(),

//     role: data.role?.trim() || null,

//     loc: data.loc?.trim() || null,

//     bio: data.bio?.trim() || null,

//     photo_src: data.photo_src || null,

//     photo_key: data.photo_key || null,

//     rating: data.rating || null,

//     achievement: data.achievement?.trim() || null,

//     tags: Array.isArray(data.tags)
//         ? data.tags
//         : [],

//     visible:
//         data.visible === undefined
//             ? true
//             : data.visible,

//     sort_order:
//         Number(data.sort_order) || 0,
// });

// export default normalizePeople;