// class ApiError extends Error {
//     constructor(statusCode, message) {
//         super(message);

//         this.statusCode = statusCode;
//         this.success = false;

//         Error.captureStackTrace(this, this.constructor);
//     }
// }



const createApiError = (
    statusCode,
    message,
    errors = null
) => {

    const err = new Error(message);

    err.statusCode = statusCode;
    err.errors = errors;

    return err;
};

export default createApiError;

// const createApiError = (statusCode, message, errors = null) => {
//     const error = new Error(message);

//     error.statusCode = statusCode;
//     error.success = false;
//     error.errors = errors;

//     return error;
// };

// export default createApiError;









// const ApiError = (statusCode, message) => {
//     const error = new Error(message);

//     error.statusCode = statusCode;
//     error.success = false;

//     return error;
// };
// export default ApiError;