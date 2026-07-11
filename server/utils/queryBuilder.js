const buildWhereClause = (filters = []) => {

    const values = [];
    const where = [];

    filters.forEach((filter) => {

        if (filter.value === undefined ||
            filter.value === "" ||
            filter.value === null) {

            return;
        }

        values.push(filter.value);

        where.push(
            filter.query(values.length)
        );

    });

    return {

        whereClause:
            where.length
                ? `WHERE ${where.join(" AND ")}`
                : "",

        values,

    };

};

export { buildWhereClause };