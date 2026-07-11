// export const getPagination = (page, limit, total) => ({
//     page,
//     limit,
//     total,
//     totalPages: Math.max(1, Math.ceil(total / limit))
// });
const getPagination = (page, limit, total) => {
    return {
        page,
        limit,
        total,
        totalPages: Math.max(
            1,
            Math.ceil(total / limit)
        ),
    };
};

export { getPagination };