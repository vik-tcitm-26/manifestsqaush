import baseRepository from "./BaseRepository.js";

import { EVENTS_SORT_COLUMNS } from "../constants/events.constants.js";
import { createCreate, createGetAll, createUpdate } from "../factories/repository.factory.js";

const TABLE = "events";

const base = baseRepository(TABLE);

const eventsRepository = {
    ...base,
    getAll : createGetAll({
    table: TABLE,
    repository: base,
    searchColumns: [
        "title",
        "summary",
        "body",
        "venue",
    ],
    sortColumns: EVENTS_SORT_COLUMNS,
}),

create :createCreate({
    table: TABLE,
    columns: [
        "title",
        "summary",
        "body",
        "venue",
        "start_date",
        "end_date",
        "header_img",
        "gallery",
        "visible",
        "featured",
        "sort_order",
    ],
}),

update : createUpdate({
    table: TABLE,
    columns: [
        "title",
        "summary",
        "body",
        "venue",
        "start_date",
        "end_date",
        "header_img",
        "gallery",
        "visible",
        "featured",
        "sort_order",
    ],
})
}

export default eventsRepository;

// const getAll = createGetAll({
//     table: TABLE,
//     repository: base,
//     searchColumns: [
//         "title",
//         "summary",
//         "body",
//         "venue",
//     ],
//     sortColumns: EVENTS_SORT_COLUMNS,
// });

// const create = createCreate({
//     table: TABLE,
//     columns: [
//         "title",
//         "summary",
//         "body",
//         "venue",
//         "start_date",
//         "end_date",
//         "header_img",
//         "gallery",
//         "visible",
//         "featured",
//         "sort_order",
//     ],
// });


// const update = createUpdate({
//     table: TABLE,
//     columns: [
//         "title",
//         "summary",
//         "body",
//         "venue",
//         "start_date",
//         "end_date",
//         "header_img",
//         "gallery",
//         "visible",
//         "featured",
//         "sort_order",
//     ],
// })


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
//                     name ILIKE $${i}
//                     OR abbr ILIKE $${i}
//                     OR addr ILIKE $${i}
//                     OR phone ILIKE $${i}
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
//         EVENTS_SORT_COLUMNS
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
//             venue,
//             day_label,
//             time_label,
//             status,
//             btn_text,
//             meta,
//             freq_label,
//             loc_short,
//             visible,
//             event_date,
//             sort_order
//         )
//         VALUES
//         (
//             $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12
//         )
//         RETURNING *
//     `;

//     const values = [
//         data.title,
//         data.venue,
//         data.day_label,
//         data.time_label,
//         data.status,
//         data.btn_text,
//         data.meta,
//         data.freq_label,
//         data.loc_short,
//         data.visible,
//         data.event_date,
//         data.sort_order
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
//             title = $2,
//             venue = $3,
//             day_label = $4,
//             time_label = $5,
//             status = $6,
//             btn_text = $7,
//             meta = $8,
//             freq_label = $9,
//             loc_short = $10,
//             visible = $11,
//             event_date = $12,
//             sort_order = $13
//         WHERE id = $1
//         RETURNING *
//     `;

//     const values = [
//         id,
//         data.title,
//         data.venue,
//         data.day_label,
//         data.time_label,
//         data.status,
//         data.btn_text,
//         data.meta,
//         data.freq_label,
//         data.loc_short,
//         data.visible,
//         data.event_date,
//         data.sort_order,
//     ];

//     const { rows } = await db.query(
//         query,
//         values
//     );

//     return rows[0] || null;

// };