import baseRepository from "./BaseRepository.js";


import { GALLERY_SORT_COLUMNS } from "../constants/gallery.constants.js";
import { createCreate, createGetAll, createUpdate } from "../factories/repository.factory.js";

const TABLE = "gallery";

const base = baseRepository(TABLE);

const galleryRepository = {
    ...base,
getAll : createGetAll({
    table: TABLE,
    repository: base,
    searchColumns: [
        "title",
        "caption",
        "cat",
    ],
    sortColumns: GALLERY_SORT_COLUMNS,
}),
create : createCreate({
    table: TABLE,
    columns: [
        "title",
        "caption",
        "cat",
        "src",
        "visible",
        "sort_order",
    ],
}),
update : createUpdate({
    table: TABLE,
    columns: [
        "title",
        "caption",
        "cat",
        "src",
        "visible",
        "sort_order",
    ],
})
}

export default galleryRepository;

// const getAll = createGetAll({
//     table: TABLE,
//     repository: base,
//     searchColumns: [
//         "title",
//         "caption",
//         "cat",
//     ],
//     sortColumns: GALLERY_SORT_COLUMNS,
// });

// const create = createCreate({
//     table: TABLE,
//     columns: [
//         "title",
//         "caption",
//         "cat",
//         "src",
//         "visible",
//         "sort_order",
//     ],
// });

// const update = createUpdate({
//     table: TABLE,
//     columns: [
//         "title",
//         "caption",
//         "cat",
//         "src",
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
//             (
//                 title ILIKE $${i}
//                 OR caption ILIKE $${i}
//                 OR cat ILIKE $${i}
//             )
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
//         GALLERY_SORT_COLUMNS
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
//             title,
//             caption,
//             cat,
//             src,
//             visible,
//             sort_order
//         )
//         VALUES
//         (
//             $1,$2,$3,$4,$5,$6
//         )
//         RETURNING *
//     `;

//     const values = [
//         data.title,
//         data.caption,
//         data.cat,
//         data.src,
//         data.visible,
//         data.sort_order,
//     ];

//     const { rows } = await db.query(query, values);

//     return rows[0];
// };

// const update = async (id, data) => {

//     const query = `
//         UPDATE ${TABLE}
//         SET
//             title = $2,
//             caption = $3,
//             cat = $4,
//             src = $5,
//             visible = $6,
//             sort_order = $7
//         WHERE id = $1
//         RETURNING *
//     `;

//     const values = [
//         id,
//         data.title,
//         data.caption,
//         data.cat,
//         data.src,
//         data.visible,
//         data.sort_order,
//     ];

//     const { rows } = await db.query(query, values);

//     return rows[0] || null;
// };

