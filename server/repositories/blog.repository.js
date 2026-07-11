import baseRepository from "./BaseRepository.js";

import { BLOG_SORT_COLUMNS } from "../constants/blog.constants.js";
import { createCreate, createGetAll, createUpdate } from "../factories/repository.factory.js";

const TABLE = "blogs";
const base = baseRepository(TABLE);

const blogRepository = {
    ...base,
    
    getAll: createGetAll({
    table: TABLE,
    repository: base,
    searchColumns: [
        "title",
        "teaser",
        "body",
        "cat",
    ],
    sortColumns: BLOG_SORT_COLUMNS,
}),
create: createCreate({
    table: TABLE,
    columns: [
        "cat",
        "icon",
        "title",
        "teaser",
        "body",
        "header_img",
        "read_min",
        "visible",
        "featured",
        "publish_date",
        "sort_order",
    ],
}),
update: createUpdate({
    table: TABLE,
    columns: [
        "cat",
        "icon",
        "title",
        "teaser",
        "body",
        "header_img",
        "read_min",
        "visible",
        "featured",
        "publish_date",
        "sort_order",
    ],
})
}

export default blogRepository;

// const getAll = createGetAll({
//     table: TABLE,
//     repository: base,
//     searchColumns: [
//         "title",
//         "teaser",
//         "body",
//         "cat",
//     ],
//     sortColumns: BLOG_SORT_COLUMNS,
// });

// const create = createCreate({
//     table: TABLE,
//     columns: [
//         "cat",
//         "icon",
//         "title",
//         "teaser",
//         "body",
//         "header_img",
//         "read_min",
//         "visible",
//         "featured",
//         "publish_date",
//         "sort_order",
//     ],
// });

// const update = createUpdate({
//     table: TABLE,
//     columns: [
//         "cat",
//         "icon",
//         "title",
//         "teaser",
//         "body",
//         "header_img",
//         "read_min",
//         "visible",
//         "featured",
//         "publish_date",
//         "sort_order",
//     ],
// });





// const getAll = createGetAll({
//     table: TABLE,
//     repository:base,
//     searchColumns: [
//         "title",
//         "teaser",
//         "body",
//         "cat",
//     ],
//     sortColumns: BLOG_SORT_COLUMNS,
// })

// const create = async (data) => {

//     const query = `
//         INSERT INTO ${TABLE}
//         (
//             cat,
//             icon,
//             title,
//             teaser,
//             body,
//             header_img,
//             read_min,
//             visible,
//             featured,
//             publish_date,
//             sort_order
//         )
//         VALUES
//         (
//             $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11
//         )
//         RETURNING *
//     `;

//     const values = [
//         data.cat,
//         data.icon,
//         data.title,
//         data.teaser,
//         data.body,
//         data.header_img,
//         data.read_min,
//         data.visible,
//         data.featured,
//         data.publish_date,
//         data.sort_order,
//     ];

//     const { rows } = await db.query(
//         query,
//         values
//     );

//     return rows[0];
// };

// const update = async (id, data) => {

//     const query = `
//         UPDATE ${TABLE}
//         SET
//             cat = $2,
//             icon = $3,
//             title = $4,
//             teaser = $5,
//             body = $6,
//             header_img = $7,
//             read_min = $8,
//             visible = $9,
//             featured = $10,
//             publish_date = $11,
//             sort_order = $12
//         WHERE id = $1
//         RETURNING *
//     `;

//     const values = [
//         id,
//         data.cat,
//         data.icon,
//         data.title,
//         data.teaser,
//         data.body,
//         data.header_img,
//         data.read_min,
//         data.visible,
//         data.featured,
//         data.publish_date,
//         data.sort_order,
//     ];

//     const { rows } = await db.query(
//         query,
//         values
//     );

//     return rows[0] || null;
// };

// export default {
//     ...base,
//     getAll,
//     create,
//     update,
// };
