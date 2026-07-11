import baseRepository from "./BaseRepository.js";


import { VIDEO_SORT_COLUMNS } from "../constants/videos.constants.js";
import { createCreate, createGetAll, createUpdate } from "../factories/repository.factory.js";

const TABLE = "videos";

const base = baseRepository(TABLE);

const videosRepository = {
    ...base,
getAll : createGetAll({
    table: TABLE,
    repository:base,
    searchColumns: [
        "title",
        "description",
        "credits",
        "cat",
    ],
    sortColumns: VIDEO_SORT_COLUMNS,
}),

create : createCreate({
    table: TABLE,
    columns: [
        "ytid",
        "title",
        "description",
        "cat",
        "credits",
        "visible",
        "sort_order",
    ],
}),

update : createUpdate({
    table: TABLE,
    columns: [
        "ytid",
        "title",
        "description",
        "cat",
        "credits",
        "visible",
        "sort_order",
    ],
})
}
export default videosRepository;








// const getAll = createGetAll({
//     table: TABLE,
//     repository:base,
//     searchColumns: [
//         "title",
//         "description",
//         "credits",
//         "cat",
//     ],
//     sortColumns: VIDEO_SORT_COLUMNS,
// })

// const create = createCreate({
//     table: TABLE,
//     columns: [
//         "ytid",
//         "title",
//         "description",
//         "cat",
//         "credits",
//         "visible",
//         "sort_order",
//     ],
// });

// const update = createUpdate({
//     table: TABLE,
//     columns: [
//         "ytid",
//         "title",
//         "description",
//         "cat",
//         "credits",
//         "visible",
//         "sort_order",
//     ],
// });


// export default {

//     ...base,

//     getAll,

//     create,

//     update,

// };


// const getAll = async ({
//     page = 1,
//     limit = 10,
//     search = "",
//     visible,
//     sort = "sort_order",
//     order = "ASC",
// }) => {

//     page = Math.max(1, Number(page) || 1);
//     limit = Math.max(1, Number(limit) || 10);

//     const offset = (page - 1) * limit;

//     const {
//         values,
//         whereClause,
//     } = buildWhereClause([
//         {
//             value: search ? `%${search}%` : "",
//             query: (i) => `
//                 (
//                     title ILIKE $${i}
//                     OR description ILIKE $${i}
//                     OR cat ILIKE $${i}
//                     OR credits ILIKE $${i}
//                 )
//             `,
//         },
//         {
//             value: visible,
//             query: (i) => `visible = $${i}`,
//         },
//     ]);

//     const {
//         sort: sortColumn,
//         order: sortOrder,
//     } = getSort(
//         sort,
//         order,
//         VIDEO_SORT_COLUMNS
//     );

//     const total = await repository.count(
//         whereClause,
//         values
//     );

//     const dataValues = [
//         ...values,
//         limit,
//         offset,
//     ];

//     const query = `
//         SELECT *
//         FROM ${TABLE}
//         ${whereClause}
//         ORDER BY ${sortColumn} ${sortOrder}
//         LIMIT $${dataValues.length - 1}
//         OFFSET $${dataValues.length}
//     `;

//     const { rows } = await db.query(
//         query,
//         dataValues
//     );

//     return {
//         items: rows,
//         pagination: getPagination(
//             page,
//             limit,
//             total
//         ),
//     };

// };

// const create = async (data) => {

//     const query = `
//         INSERT INTO ${TABLE}
//         (
//             ytid,
//             title,
//             description,
//             cat,
//             credits,
//             visible,
//             sort_order
//         )
//         VALUES
//         (
//             $1,$2,$3,$4,$5,$6,$7
//         )
//         RETURNING *
//     `;

//     const values = [
//         data.ytid,
//         data.title,
//         data.description,
//         data.cat,
//         data.credits,
//         data.visible,
//         data.sort_order,
//     ];

//     const { rows } = await db.query(
//         query,
//         values
//     );

//     return rows[0] || null;

// };

// const update = async (
//     id,
//     data
// ) => {

//     const query = `
//         UPDATE ${TABLE}
//         SET
//             ytid = $2,
//             title = $3,
//             description = $4,
//             cat = $5,
//             credits = $6,
//             visible = $7,
//             sort_order = $8
//         WHERE id = $1
//         RETURNING *
//     `;

//     const values = [
//         id,
//         data.ytid,
//         data.title,
//         data.description,
//         data.cat,
//         data.credits,
//         data.visible,
//         data.sort_order,
//     ];

//     const { rows } = await db.query(
//         query,
//         values
//     );

//     return rows[0] || null;

// };

