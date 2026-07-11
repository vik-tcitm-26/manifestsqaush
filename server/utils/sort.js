// FOR BOTH OBJECTS AND ARRAYS contants==>>
export const getSort = (
    sort = "sort_order",
    order = "ASC",
    allowedColumns = []
) => {

    let sortColumn = "sort_order";

    if (Array.isArray(allowedColumns)) {

        sortColumn = allowedColumns.includes(sort)
            ? sort
            : "sort_order";

    } else if (
        allowedColumns &&
        typeof allowedColumns === "object"
    ) {

        sortColumn =
            allowedColumns[sort] ??
            allowedColumns.sort_order ??
            "sort_order";

    }

    const sortOrder =
        String(order).toUpperCase() === "DESC"
            ? "DESC"
            : "ASC";

    return {
        sort: sortColumn,
        order: sortOrder,
    };

};


// FOR OBJECTS contants==>>

// export const getSort = (
//     sort,
//     order,
//     allowedColumns
// ) => {

//     const sortColumn =
//         allowedColumns[sort] ??
//         allowedColumns.sort_order;

//     const sortOrder =
//         order?.toUpperCase() === "DESC"
//             ? "DESC"
//             : "ASC";

//     return {
//         sort: sortColumn,
//         order: sortOrder,
//     };

// };




//  FOR ARRAYS contants==>>


// const getSort = (
//     sort,
//     order,
//     allowedColumns,
//     defaultColumn = "sort_order"
// ) => {

//     if (!allowedColumns.includes(sort)) {
//         sort = defaultColumn;
//     }

//     order =
//         order?.toUpperCase() === "DESC"
//             ? "DESC"
//             : "ASC";

//     return {
//         sort,
//         order,
//     };
// };

// export { getSort };










// const allowedSort = [
//     "name",
//     "sort_order",
//     "created_at",
//     "updated_at",
//     "section",
// ];

// if (!allowedSort.includes(sort)) {
//     sort = "sort_order";
// }

// order =
//     order.toUpperCase() === "DESC"
//         ? "DESC"
//         : "ASC";