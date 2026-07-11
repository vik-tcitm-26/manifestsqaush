import db from "../config/connectDB.js";

const baseRepository = (table) => {

    const findById = async (id) => {

        const query = `
            SELECT *
            FROM ${table}
            WHERE id = $1
            LIMIT 1
        `;

        const { rows } = await db.query(query, [id]);

        return rows[0] || null;
    };

    const remove = async (id) => {

        const query = `
            DELETE FROM ${table}
            WHERE id = $1
            RETURNING *
        `;

        const { rows } = await db.query(query, [id]);

        return rows[0] || null;
    };

    const count = async (
        whereClause = "",
        values = []
    ) => {

        const query = `
            SELECT COUNT(*)::INTEGER AS total
            FROM ${table}
            ${whereClause}
        `;

        const { rows } = await db.query(
            query,
            values
        );

        return Number(rows[0].total);
    };

    // -------------------------
    // Generic field updater
    // -------------------------

    const updateField = async (
        id,
        field,
        value
    ) => {

        const query = `
            UPDATE ${table}
            SET
                ${field} = $2
            WHERE id = $1
            RETURNING *
        `;

        const { rows } = await db.query(
            query,
            [
                id,
                value,
            ]
        );

        return rows[0] || null;
    };

    const updateVisibility = (
        id,
        visible
    ) => updateField(
        id,
        "visible",
        visible
    );

    const updateSortOrder = (
        id,
        sortOrder
    ) => updateField(
        id,
        "sort_order",
        sortOrder
    );

    return {

        findById,

        remove,

        count,

        updateVisibility,

        updateSortOrder,

    };
//     return Object.freeze({
//     findById,
//     remove,
//     count,
//     updateVisibility,
//     updateSortOrder,
// });

};

export default baseRepository;





// import db from "../config/connectDB.js";

// const baseRepository = (table) => {

//     const findById = async (id) => {

//         const query = `
//             SELECT *
//             FROM ${table}
//             WHERE id = $1
//             LIMIT 1
//         `;

//         const { rows } = await db.query(query, [id]);

//         return rows[0] || null;
//     };

//     const remove = async (id) => {

//         const query = `
//             DELETE FROM ${table}
//             WHERE id = $1
//             RETURNING *
//         `;

//         const { rows } = await db.query(query, [id]);

//         return rows[0] || null;
//     };

//     const updateVisibility = async (
//         id,
//         visible
//     ) => {

//         const query = `
//             UPDATE ${table}
//             SET visible = $2
//             WHERE id = $1
//             RETURNING *
//         `;

//         const { rows } = await db.query(query, [
//             id,
//             visible,
//         ]);

//         return rows[0] || null;
//     };

//     const updateSortOrder = async (
//         id,
//         sortOrder
//     ) => {

//         const query = `
//             UPDATE ${table}
//             SET sort_order = $2
//             WHERE id = $1
//             RETURNING *
//         `;

//         const { rows } = await db.query(query, [
//             id,
//             sortOrder,
//         ]);

//         return rows[0] || null;
//     };

//     const count = async (
//         whereClause = "",
//         values = []
//     ) => {

//         const query = `
//             SELECT COUNT(*)::INTEGER AS total
//             FROM ${table}
//             ${whereClause}
//         `;

//         const { rows } = await db.query(
//             query,
//             values
//         );

//         return rows[0].total;
//     };

//     return {
//         findById,
//         remove,
//         updateVisibility,
//         updateSortOrder,
//         count,
//     };
// };

// export default baseRepository;











// import db from "../config/connectDB.js";

// const baseRepository = (table) => {

//     const findById = async (id) => {

//         const query = `
//             SELECT *
//             FROM ${table}
//             WHERE id = $1
//             LIMIT 1
//         `;

//         const { rows } = await db.query(query, [id]);

//         return rows[0] || null;
//     };

//     const exists = async (id) => {

//         const query = `
//             SELECT EXISTS (
//                 SELECT 1
//                 FROM ${table}
//                 WHERE id = $1
//             ) AS exists
//         `;

//         const { rows } = await db.query(query, [id]);

//         return rows[0].exists;
//     };

//     const remove = async (id) => {

//         const query = `
//             DELETE FROM ${table}
//             WHERE id = $1
//             RETURNING *
//         `;

//         const { rows } = await db.query(query, [id]);

//         return rows[0] || null;
//     };

//     const updateVisibility = async (id, visible) => {

//         const query = `
//             UPDATE ${table}
//             SET
//                 visible = $2
//             WHERE id = $1
//             RETURNING *
//         `;

//         const { rows } = await db.query(query, [
//             id,
//             visible,
//         ]);

//         return rows[0] || null;
//     };

//     const updateSortOrder = async (id, sortOrder) => {

//         const query = `
//             UPDATE ${table}
//             SET
//                 sort_order = $2
//             WHERE id = $1
//             RETURNING *
//         `;

//         const { rows } = await db.query(query, [
//             id,
//             sortOrder,
//         ]);

//         return rows[0] || null;
//     };

//     const count = async (
//         whereClause = "",
//         values = []
//     ) => {

//         const query = `
//             SELECT COUNT(*)::INTEGER AS total
//             FROM ${table}
//             ${whereClause}
//         `;

//         const { rows } = await db.query(
//             query,
//             values
//         );

//         return Number(rows[0].total);
//     };

//     return {

//         findById,

//         exists,

//         remove,

//         updateVisibility,

//         updateSortOrder,

//         count,

//     };

// };

// export default baseRepository;