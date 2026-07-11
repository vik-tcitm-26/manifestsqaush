import {
    trim,
    booleanDefault,
    numberDefault,
} from "../utils/normalizer.js";


const normalizeBlog = (data) => ({

    cat: trim(data.cat),

    icon: trim(data.icon),

    title: trim(data.title),

    teaser: trim(data.teaser),

    body: trim(data.body),

    header_img: trim(data.header_img),

    read_min: numberDefault(
        data.read_min,
        5
    ),

    featured: booleanDefault(
        data.featured,
        false
    ),

    publish_date: trim(data.publish_date),

    visible: booleanDefault(
        data.visible,
        true
    ),

    sort_order: numberDefault(
        data.sort_order,
        0
    ),

});
export default normalizeBlog;




// const normalizeBlog = (data) => ({
//     cat: trim(data.cat),

//     icon: trim(data.icon),

//     title: trim(data.title),

//     teaser: trim(data.teaser),

//     body: trim(data.body),

//     header_img: trim(data.header_img),

//     read_min: numberDefault(
//     data.read_min,
//     5
// ),
//     // read_min: numberDefault(data.read_min, null),

//     featured: booleanDefault(
//     data.featured,
//     false
// ),
//     // featured: booleanDefault(
//     //     data.featured,
//     //     false
//     // ),

//     publish_date: trim(data.publish_date),

//     visible: booleanDefault(
//     data.visible,
//     true
// ),

//     sort_order: numberDefault(
//     data.sort_order,
//     0
// ),
// });








// const normalizeBlog = (data) => ({
//     cat: data.cat?.trim(),

//     icon: data.icon?.trim(),

//     title: data.title?.trim() || null,

//     teaser: data.teaser?.trim() || null,

//     body: data.body?.trim() || null,

//     header_img: data.header_img?.trim() || null,

//     read_min: Number(data.read_min) || null,

//     featured:
//         data.featured === undefined
//             ? false
//             : data.featured,

//     publish_date:
//         data.publish_date?.trim() || null,

//     visible:
//         data.visible === undefined
//             ? true
//             : data.visible,

//     sort_order:
//         Number(data.sort_order) || 0,
// });

// export default normalizeBlog;