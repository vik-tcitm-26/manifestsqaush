import baseRepository from "./BaseRepository.js";

import { CLUB_SORT_COLUMNS } from "../constants/clubs.constants.js";
import { createCreate, createGetAll, createUpdate } from "../factories/repository.factory.js";

const TABLE = "clubs";

const base = baseRepository(TABLE);

const clubsRepository ={
    ...base,
    getAll: createGetAll({
    table: TABLE,
    repository: base,
    searchColumns: [
        "name",
        "abbr",
        "addr",
        "phone",
    ],
    sortColumns: CLUB_SORT_COLUMNS,
}),

create: createCreate({
    table: TABLE,
    columns: [
        "name",
        "abbr",
        "addr",
        "phone",
        "email",
        "website",
        "lat",
        "lng",
        "logo",
        "visible",
        "sort_order",
    ],
}),
update : createUpdate({
    table: TABLE,
    columns: [
        "name",
        "abbr",
        "addr",
        "phone",
        "email",
        "website",
        "lat",
        "lng",
        "logo",
        "visible",
        "sort_order",
    ],
})
}

const getAll = createGetAll({
    table: TABLE,
    repository: base,
    searchColumns: [
        "name",
        "abbr",
        "addr",
        "phone",
    ],
    sortColumns: CLUB_SORT_COLUMNS,
});

const create = createCreate({
    table: TABLE,
    columns: [
        "name",
        "abbr",
        "addr",
        "phone",
        "email",
        "website",
        "lat",
        "lng",
        "logo",
        "visible",
        "sort_order",
    ],
});

const update = createUpdate({
    table: TABLE,
    columns: [
        "name",
        "abbr",
        "addr",
        "phone",
        "email",
        "website",
        "lat",
        "lng",
        "logo",
        "visible",
        "sort_order",
    ],
});

export default clubsRepository;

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
//         CLUB_SORT_COLUMNS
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
//             name,
//             abbr,
//             addr,
//             phone,
//             courts,
//             description,
//             badge,
//             website,
//             visible,
//             sort_order
//         )
//         VALUES
//         (
//             $1,$2,$3,$4,$5,$6,$7,$8,$9,$10
//         )
//         RETURNING *
//     `;

//     const values = [
//         data.name,
//         data.abbr,
//         data.addr,
//         data.phone,
//         data.courts,
//         data.description,
//         data.badge,
//         data.website,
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
//             name = $2,
//             abbr = $3,
//             addr = $4,
//             phone = $5,
//             courts = $6,
//             description = $7,
//             badge = $8,
//             website = $9,
//             visible = $10,
//             sort_order = $11
//         WHERE id = $1
//         RETURNING *
//     `;

//     const values = [
//         id,
//         data.name,
//         data.abbr,
//         data.addr,
//         data.phone,
//         data.courts,
//         data.description,
//         data.badge,
//         data.website,
//         data.visible,
//         data.sort_order,
//     ];

//     const { rows } = await db.query(
//         query,
//         values
//     );

//     return rows[0] || null;

// };

