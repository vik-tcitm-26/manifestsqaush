import baseRepository from "./BaseRepository.js";


import {SPONSORS_SORT_COLUMNS} from "../constants/sponsors.constants.js"
import { createCreate, createGetAll, createUpdate } from "../factories/repository.factory.js";

const TABLE = "sponsors";

const base = baseRepository(TABLE);


const sponsorsRepository ={
    ...base,
getAll : createGetAll({
    table: TABLE,
    repository: base,
    searchColumns: [
        "name",
        "tier",
    ],
    sortColumns: SPONSORS_SORT_COLUMNS,
}),

create : createCreate({
    table: TABLE,
    columns: [
        "name",
        "tier",
        "url",
        "logo",
        "visible",
        "show_ribbon",
        "sort_order",
    ],
}),
update : createUpdate({
    table: TABLE,
    columns: [
        "name",
        "tier",
        "url",
        "logo",
        "visible",
        "show_ribbon",
        "sort_order",
    ],
})
};

export default sponsorsRepository;

// const getAll = createGetAll({
//     table: TABLE,
//     repository: base,
//     searchColumns: [
//         "name",
//         "tier",
//     ],
//     sortColumns: SPONSORS_SORT_COLUMNS,
// });

// const create = createCreate({
//     table: TABLE,
//     columns: [
//         "name",
//         "tier",
//         "url",
//         "logo",
//         "visible",
//         "show_ribbon",
//         "sort_order",
//     ],
// });
// const update = createUpdate({
//     table: TABLE,
//     columns: [
//         "name",
//         "tier",
//         "url",
//         "logo",
//         "visible",
//         "show_ribbon",
//         "sort_order",
//     ],
// });
// export default {
//     ...base,
//     getAll,
//     create,
//     update,
// };

// const getAll = async({
//     page=1,
//     limit = 10,
//     search = "",
//     visible,
//     sort = "sort_order",
//     order = "ASC",
// })=>{
//     page = Math.max(1, Number(page) || 1);
//     limit = Math.max(1, Number(limit) || 10);

//     const offset = (page - 1) * limit;
//     const {
//         values,
//         whereClause
//     }=buildWhereClause([
//         {
//             value: search ? `%${search}%` : "",
//             query: (i) => `
//                 (
//                 name ILIKE $${i}
//                 OR tier ILIKE $${i}
//             )
//             `
//         },{
//             value: visible,
//             query: (i) => `visible = $${i}`
//         }
//     ]);

//     const {
//         sort: sortColumn,
//         order: sortOrder,
//     } = getSort(
//         sort,
//         order,
//         SPONSORS_SORT_COLUMNS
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
//             query,
//             dataValues
//         );

//     return {
//         items: rows,
//         pagination: getPagination(
//             page,
//             limit,
//             total
//         ),
//     };
// }

// const create = async(data)=>{
//     const query = `
//         INSERT INTO ${TABLE}
//         (
//             name,
//             tier,
//             url,
//             logo,
//             visible,
//             show_ribbon,
//             sort_order
//         )
//             VALUES
//             (
//                 $1,$2,$3,$4,$5,$6,$7
//             )
//                 RETURNING *
//     `;

//     const values=[
//         data.name,
//         data.tier || "General Sponsor",
//         data.url,
//         data.logo,
//         data.visible,
//         data.show_ribbon,
//         data.sort_order
//     ];

//     const { rows } = await db.query(
//             query,
//             values
//         );
    
//         return rows[0];
// }

// const update = async (id, data) => {
//     const query = `
//         UPDATE ${TABLE}
//         SET 
//             name = $2,
//             tier = $3,
//             url = $4,
//             logo = $5,
//             visible = $6,
//             show_ribbon = $7,
//             sort_order = $8
//             WHERE id = $1
//         RETURNING *
//     `;

//     const values = [
//         id,
//         data.name,
//         data.tier?.trim() ||
//     "General Sponsor",
//         data.url,
//         data.logo,
//         data.visible,
//         data.show_ribbon,
//         data.sort_order,
//     ];

//     const { rows } = await db.query(
//             query,
//             values
//         );
    
//         return rows[0] || null;
// }

