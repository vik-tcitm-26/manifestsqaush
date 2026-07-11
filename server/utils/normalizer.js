export const trim = (value) => {

    if (
        value === undefined ||
        value === null
    ) {
        return null;
    }

    const text = String(value).trim();

    return text || null;
};

// export const trim = (value) =>
//     value?.trim() || null;


export const booleanDefault = (
    value,
    defaultValue = true
) => {

    if (
        value === undefined ||
        value === null
    ) {
        return defaultValue;
    }

    return value;
};


// export const booleanDefault = (
//     value,
//     defaultValue = true
// ) =>
//     value === undefined
//         ? defaultValue
//         : value;


export const numberDefault = (
    value,
    defaultValue = 0
) => {

    if (
        value === undefined ||
        value === null ||
        value === ""
    ) {
        return defaultValue;
    }

    const number = Number(value);

    return Number.isNaN(number)
        ? defaultValue
        : number;
};        
// export const numberDefault = (
//     value,
//     defaultValue = 0
// ) =>
//     Number(value) || defaultValue;

export const stringArray = (value) =>
    Array.isArray(value)
        ? value
        : [];