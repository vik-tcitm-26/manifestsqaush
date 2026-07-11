const buildSearchQuery = (searchColumns, index) => {
    return `(
        ${searchColumns
            .map(column => `${column} ILIKE $${index}`)
            .join(" OR ")}
    )`;
};

export default buildSearchQuery;