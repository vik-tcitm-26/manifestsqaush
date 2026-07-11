import createApiError from "../utils/createApiError.js";

const validate = (schema) => {
    return async (req, res, next) => {

        console.log("BODY");
        console.log(req.body);

        console.log("FILES");
        console.log(req.files);

        const result = await schema.safeParseAsync(req.body);

        if (!result.success) {

            const errors = result.error.issues.map((issue) => ({
                field: issue.path.join("."),
                message: issue.message,
            }));

            return next(
                createApiError(
                    400,
                    "Validation failed",
                    errors
                )
            );
        }

        req.body = result.data;

        next();
    };
};

export default validate;


// import { ZodError } from "zod";
// import createApiError from "../utils/createApiError.js";

// const validate = (schema) => {
//     return async (req, res, next) => {
//         try {
//             req.body = await schema.parseAsync(req.body);
//             next();
//         } catch (error) {

//             if (error instanceof ZodError) {

//                 const errors = error.issues.map((err) => ({
//                     field: err.path.join("."),
//                     message: err.message
//                 }));

//                 return next(
//                     createApiError(
//                         400,
//                         "Validation failed",
//                         errors
//                     )
//                 );
//             }

//             next(error);
//         }
//     };
// };

// export default validate;
// import createApiError from "../utils/createApiError.js";

// const validate = (schema) => {

//     return async (req, res, next) => {

//         try {

//             req.body = await schema.parseAsync(req.body);

//             next();

//         } catch (error) {

//             const errors = error.errors?.map(err => ({
//                 field: err.path.join("."),
//                 message: err.message
//             }));

//             next(
//                 createApiError(
//                     400,
//                     "Validation failed",
//                     errors
//                 )
//             );

//         }

//     };

// };

// export default validate;