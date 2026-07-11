import createUpload from "../middleware/upload.middleware.js";

const createUploadFactory = ({
    type,
    folder,
    fields = [],
}) => {

    const upload = createUpload({
        type,
        folder,
    });

    if (fields.length === 0) {
        return upload.none();
    }

    if (fields.length === 1 && fields[0].maxCount === 1) {
        return upload.single(fields[0].name);
    }

    return upload.fields(fields);

};

export default createUploadFactory;



// (req, res, next) => {

//     req.body.icon =
//         req.files.icon?.[0]?.filename;

//     req.body.header_img =
//         req.files.header_img?.[0]?.filename;

//     next();

// },


// import createUpload from "../middleware/upload.middleware.js";

// const createUploadFactory = (config) => {

//     const upload = createUpload(config);

//     return {
//         none: () => upload.none(),

//         single: (field) =>
//             upload.single(field),

//         array: (field, maxCount = 10) =>
//             upload.array(field, maxCount),

//         fields: (fields) =>
//             upload.fields(fields),
//     };

// };

// export default createUploadFactory;