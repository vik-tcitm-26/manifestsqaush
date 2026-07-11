import path from "path";

const extractUploadedFiles = (
    req,
    fields = [],
    options = {}
) => {

    const {
        storeAs = "filename",
    } = options;

    const payload = {
        ...req.body,
    };

    fields.forEach((field) => {

        const file = req.files?.[field]?.[0];

        if (!file) return;

        if (storeAs === "relativePath") {

            payload[field] = path
                .relative("uploads", file.path)
                .replace(/\\/g, "/");

        } else {

            payload[field] = file.filename;

        }

    });

    return payload;

};

export default extractUploadedFiles;

// import path from "path";

// const extractUploadedFiles = (
//     req,
//     fields = [],
//     options = {}
// ) => {

//     const {
//         storeAs = "relativePath", // "filename" | "relativePath"
//     } = options;

//     const payload = {
//         ...req.body,
//     };

//     fields.forEach((field) => {

//         const file = req.files?.[field]?.[0];

//         if (!file) return;

//         if (storeAs === "filename") {

//             payload[field] = file.filename;

//         } else {

//             const relativePath = path
//                 .relative("uploads", file.path)
//                 .replace(/\\/g, "/");

//             payload[field] = relativePath;

//         }

//     });

//     return payload;

// };

// export default extractUploadedFiles;

// // const extractUploadedFiles = (
// //     req,
// //     fields = []
// // ) => {

// //     const payload = {
// //         ...req.body,
// //     };

// //     fields.forEach(field => {

// //         const file = req.files?.[field]?.[0];

// //         if (file) {
// //             payload[field] = file.filename;
// //         }

// //     });

// //     return payload;
// // };

// // export default extractUploadedFiles;