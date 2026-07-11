import ApiError from "../utils/createApiError.js";

export const createCrudService = ({
    repository,
    entityName,
    normalize = (data) => data,
}) => {

    const getAll = async (query) => {
        return repository.getAll(query);
    };

    const getById = async (id) => {

        const item = await repository.findById(id);

        if (!item) {
            throw new ApiError(
                404,
                `${entityName} not found`
            );
        }

        return item;
    };

    const create = async (data) => {

        const payload = normalize(data);

        return repository.create(payload);
    };

    const update = async (id, data) => {

        const payload = normalize(data);

        const result = await repository.update(
            id,
            payload
        );

        if (!result) {
            throw new ApiError(
                404,
                `${entityName} not found`
            );
        }

        return result;
    };

    const remove = async (id) => {

        const result = await repository.remove(id);

        if (!result) {
            throw new ApiError(
                404,
                `${entityName} not found`
            );
        }

        return result;
    };

    const updateVisibility = async (
        id,
        visible
    ) => {

        const result =
            await repository.updateVisibility(
                id,
                visible
            );

        if (!result) {
            throw new ApiError(
                404,
                `${entityName} not found`
            );
        }

        return result;
    };

    const updateSortOrder = async (
        id,
        sortOrder
    ) => {

        const result =
            await repository.updateSortOrder(
                id,
                sortOrder
            );

        if (!result) {
            throw new ApiError(
                404,
                `${entityName} not found`
            );
        }

        return result;
    };

    return {
        getAll,
        getById,
        create,
        update,
        remove,
        updateVisibility,
        updateSortOrder,
    };
};