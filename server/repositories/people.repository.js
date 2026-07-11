import baseRepository from "./BaseRepository.js";

import {
    createGetAll,
    createCreate,
    createUpdate,
} from "../factories/repository.factory.js";

import { PEOPLE_SORT_COLUMNS } from "../constants/people.constants.js";

const TABLE = "people";

const base = baseRepository(TABLE);

const peopleRepository = {

    ...base,

    getAll: createGetAll({
        table: TABLE,
        repository: base,
        searchColumns: [
            "name",
            "role",
            "loc",
        ],
        sortColumns: PEOPLE_SORT_COLUMNS,
        filters: [
            {
                key: "section",
                query: (i) => `section = $${i}`,
            },
        ],
    }),

    create: createCreate({
        table: TABLE,
        columns: [
            "section",
            "name",
            "role",
            "loc",
            "bio",
            "photo_src",
            "photo_key",
            "rating",
            "achievement",
            "tags",
            "visible",
            "sort_order",
        ],
    }),

    update: createUpdate({
        table: TABLE,
        columns: [
            "section",
            "name",
            "role",
            "loc",
            "bio",
            "photo_src",
            "photo_key",
            "rating",
            "achievement",
            "tags",
            "visible",
            "sort_order",
        ],
    }),

};

export default peopleRepository;



































// import db from "../config/connectDB.js";
// import baseRepository from "./BaseRepository.js";

// import { buildWhereClause } from "../utils/queryBuilder.js";
// import { getPagination } from "../utils/pagination.js";
// import { getSort } from "../utils/sort.js";

// import { PEOPLE_SORT_COLUMNS } from "../constants/people.constants.js";
// import { createCreate, createGetAll, createUpdate } from "../factories/repository.factory.js";

// const TABLE = "people";

// const base = baseRepository(TABLE);


// const getAll = createGetAll({
//     table: TABLE,
//     repository: base,
//     searchColumns: [
//         "name",
//         "role",
//         "loc",
//     ],
//     sortColumns: PEOPLE_SORT_COLUMNS,
//     extraFilters: ({ section }) => [
//         {
//             value: section,
//             query: (i) => `section = $${i}`,
//         },
//     ],
//     // filters: [
//     //     {
//     //         key: "section",
//     //         query: (i) => `section = $${i}`,
//     //     },
//     // ],
// });

// const getBySection = async (section) => {

//     const query = `
//         SELECT *
//         FROM ${TABLE}
//         WHERE section = $1
//         ORDER BY sort_order ASC
//     `;

//     const { rows } = await db.query(
//         query,
//         [section]
//     );

//     return rows;

// };


// const create = createCreate({
//     table: TABLE,
//     columns: [
//         "section",
//         "name",
//         "role",
//         "loc",
//         "bio",
//         "photo_src",
//         "photo_key",
//         "rating",
//         "achievement",
//         "tags",
//         "visible",
//         "sort_order",
//     ],
// });

// const update = createUpdate({
//     table: TABLE,
//     columns: [
//         "section",
//         "name",
//         "role",
//         "loc",
//         "bio",
//         "photo_src",
//         "photo_key",
//         "rating",
//         "achievement",
//         "tags",
//         "visible",
//         "sort_order",
//     ],
// });

// // const create = async (data) => {

// //     const query = `
// //         INSERT INTO ${TABLE}
// //         (
// //             section,
// //             name,
// //             role,
// //             loc,
// //             bio,
// //             photo_src,
// //             photo_key,
// //             rating,
// //             achievement,
// //             tags,
// //             visible,
// //             sort_order
// //         )
// //         VALUES
// //         (
// //             $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12
// //         )
// //         RETURNING *
// //     `;

// //     const values = [
// //         data.section,
// //         data.name,
// //         data.role,
// //         data.loc,
// //         data.bio,
// //         data.photo_src,
// //         data.photo_key,
// //         data.rating,
// //         data.achievement,
// //         data.tags,
// //         data.visible,
// //         data.sort_order,
// //     ];

// //     const { rows } = await db.query(
// //         query,
// //         values
// //     );

// //     return rows[0];

// // };

// // const update = async (
// //     id,
// //     data
// // ) => {

// //     const query = `
// //         UPDATE ${TABLE}
// //         SET
// //             section = $2,
// //             name = $3,
// //             role = $4,
// //             loc = $5,
// //             bio = $6,
// //             photo_src = $7,
// //             photo_key = $8,
// //             rating = $9,
// //             achievement = $10,
// //             tags = $11,
// //             visible = $12,
// //             sort_order = $13
// //         WHERE id = $1
// //         RETURNING *
// //     `;

// //     const values = [
// //         id,
// //         data.section,
// //         data.name,
// //         data.role,
// //         data.loc,
// //         data.bio,
// //         data.photo_src,
// //         data.photo_key,
// //         data.rating,
// //         data.achievement,
// //         data.tags,
// //         data.visible,
// //         data.sort_order,
// //     ];

// //     const { rows } = await db.query(
// //         query,
// //         values
// //     );

// //     return rows[0] || null;

// // };

// export default {

//     ...base,

//     getAll,

//     getBySection,

//     create,

//     update,

// };















// // const getAll = async ({
// //     page = 1,
// //     limit = 10,
// //     search = "",
// //     section = "",
// //     visible,
// //     sort = "sort_order",
// //     order = "ASC",
// // }) => {

// //     page = Math.max(1, Number(page) || 1);
// //     limit = Math.max(1, Number(limit) || 10);

// //     const offset = (page - 1) * limit;

// //     const {
// //         values,
// //         whereClause,
// //     } = buildWhereClause([
// //         {
// //             value: search ? `%${search}%` : "",
// //             query: (i) => `
// //                 (
// //                     name ILIKE $${i}
// //                     OR role ILIKE $${i}
// //                     OR loc ILIKE $${i}
// //                 )
// //             `,
// //         },
// //         {
// //             value: section,
// //             query: (i) => `section = $${i}`,
// //         },
// //         {
// //             value: visible,
// //             query: (i) => `visible = $${i}`,
// //         },
// //     ]);

// //     const {
// //         sort: sortColumn,
// //         order: sortOrder,
// //     } = getSort(
// //         sort,
// //         order,
// //         PEOPLE_SORT_COLUMNS
// //     );

// //     const total = await repository.count(
// //         whereClause,
// //         values
// //     );

// //     const dataValues = [
// //         ...values,
// //         limit,
// //         offset,
// //     ];

// //     const query = `
// //         SELECT *
// //         FROM ${TABLE}
// //         ${whereClause}
// //         ORDER BY ${sortColumn} ${sortOrder}
// //         LIMIT $${dataValues.length - 1}
// //         OFFSET $${dataValues.length}
// //     `;

// //     const { rows } = await db.query(
// //         query,
// //         dataValues
// //     );

// //     return {
// //         items: rows,
// //         pagination: getPagination(
// //             page,
// //             limit,
// //             total
// //         ),
// //     };

// // };
