import db from "../config/connectDB.js";

import { buildWhereClause } from "../utils/queryBuilder.js";
import buildSearchQuery from "../utils/buildSearchQuery.js";
import { getPagination } from "../utils/pagination.js";
import { getSort } from "../utils/sort.js";

export const createGetAll = ({
    table,
    repository,
    searchColumns,
    sortColumns,
    extraFilters = () => [],
}) => {

    return async (params = {}) => {

        const {
            page = 1,
            limit = 10,
            search = "",
            visible,
            sort = "sort_order",
            order = "ASC",
        } = params;

        const currentPage = Math.max(1, Number(page) || 1);
        const pageSize = Math.max(1, Number(limit) || 10);
        const offset = (currentPage - 1) * pageSize;

        const conditions = [
            {
                value: search ? `%${search}%` : "",
                query: (i) => buildSearchQuery(searchColumns, i),
            },

            ...extraFilters(params),

            {
                value: visible,
                query: (i) => `visible = $${i}`,
            },
        ];

        const {
            values,
            whereClause,
        } = buildWhereClause(conditions);

        const {
            sort: sortColumn,
            order: sortOrder,
        } = getSort(
            sort,
            order,
            sortColumns
        );

        const total = await repository.count(
            whereClause,
            values
        );

        const dataValues = [
            ...values,
            pageSize,
            offset,
        ];

        const query = `
            SELECT *
            FROM ${table}
            ${whereClause}
            ORDER BY ${sortColumn} ${sortOrder}
            LIMIT $${dataValues.length - 1}
            OFFSET $${dataValues.length}
        `;

        const { rows } = await db.query(
            query,
            dataValues
        );

        return {
            items: rows,
            pagination: getPagination(
                currentPage,
                pageSize,
                total
            ),
        };
    };
};

export const createCreate = ({
    table,
    columns,
}) => {

    const placeholders = columns
        .map((_, index) => `$${index + 1}`)
        .join(", ");

    const columnList = columns.join(", ");

    const query = `
        INSERT INTO ${table}
        (
            ${columnList}
        )
        VALUES
        (
            ${placeholders}
        )
        RETURNING *
    `;

    return async (data) => {

        const values = columns.map(column => data[column]);

        const { rows } = await db.query(
            query,
            values
        );

        return rows[0];
    };
};

export const createUpdate = ({
    table,
    columns,
}) => {

    return async (id, data) => {

        const setClause = columns
            .map((column, index) => `${column} = $${index + 2}`)
            .join(",\n            ");

        const values = [
            id,
            ...columns.map(column => data[column]),
        ];

        const query = `
            UPDATE ${table}
            SET
                ${setClause}
            WHERE id = $1
            RETURNING *
        `;

        const { rows } = await db.query(
            query,
            values
        );

        return rows[0] || null;
    };
};