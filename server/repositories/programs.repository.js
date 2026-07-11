import baseRepository from "./BaseRepository.js";


import { PROGRAMS_SORT_COLUMNS } from "../constants/programs.constants.js";
import { createCreate, createGetAll, createUpdate } from "../factories/repository.factory.js";

const TABLE = "programs";

const base = baseRepository(TABLE);


const programRepository = {
    ...base,
getAll : createGetAll({
    table: TABLE,
    repository: base,
    searchColumns: [
        "num",
        "title",
        "eyebrow",
        "description",
    ],
    sortColumns: PROGRAMS_SORT_COLUMNS,
}),
create : createCreate({
    table: TABLE,
    columns: [
        "num",
        "title",
        "eyebrow",
        "description",
        "pills",
        "visible",
        "sort_order",
    ],
}),
update : createUpdate({
    table: TABLE,
    columns: [
        "num",
        "title",
        "eyebrow",
        "description",
        "pills",
        "visible",
        "sort_order",
    ],
})
}
export default programRepository;

// const getAll = createGetAll({
//     table: TABLE,
//     repository: base,
//     searchColumns: [
//         "num",
//         "title",
//         "eyebrow",
//         "description",
//     ],
//     sortColumns: PROGRAMS_SORT_COLUMNS,
// });

// const create = createCreate({
//     table: TABLE,
//     columns: [
//         "num",
//         "title",
//         "eyebrow",
//         "description",
//         "pills",
//         "visible",
//         "sort_order",
//     ],
// });

// const update = createUpdate({
//     table: TABLE,
//     columns: [
//         "num",
//         "title",
//         "eyebrow",
//         "description",
//         "pills",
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
//                     num ILIKE $${i}
//                     OR title ILIKE $${i}
//                     OR eyebrow ILIKE $${i}
//                     OR description ILIKE $${i}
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
//         PROGRAMS_SORT_COLUMNS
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
//             num,
//             title,
//             eyebrow,
//             description,
//             pills,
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
//         data.num,
//         data.title,
//         data.eyebrow,
//         data.description,
//         data.pills,
//         data.visible,
//         data.sort_order,
//     ];

//     const { rows } = await db.query(
//         query,
//         values
//     );

//     return rows[0];
// };

// const update = async (
//     id,
//     data
// ) => {

//     const query = `
//         UPDATE ${TABLE}
//         SET
//             num = $2,
//             title = $3,
//             eyebrow = $4,
//             description = $5,
//             pills = $6,
//             visible = $7,
//             sort_order = $8
//         WHERE id = $1
//         RETURNING *
//     `;

//     const values = [
//         id,
//         data.num,
//         data.title,
//         data.eyebrow,
//         data.description,
//         data.pills,
//         data.visible,
//         data.sort_order,
//     ];

//     const { rows } = await db.query(
//         query,
//         values
//     );

//     return rows[0] || null;
// };


