import fs from "fs";
import path from "path";

import multer from "multer";

import generateFileName from "../utils/fileName.js";

import {
    isValidUploadFolder,
} from "../utils/allowedUploadFolders.js";

import {
    IMAGE_UPLOAD,
    VIDEO_UPLOAD,
} from "../utils/uploadConfig.js";

const createUpload = ({
    type,
    folder,
}) => {

    if (!isValidUploadFolder(type, folder)) {
        throw new Error(
            `Invalid upload folder: ${type}/${folder}`
        );
    }

    const config =
        type === "images"
            ? IMAGE_UPLOAD
            : VIDEO_UPLOAD;

    const storage = multer.diskStorage({

        destination(req, file, cb) {

            const uploadPath = path.join(
                process.cwd(),
                "uploads",
                type,
                folder
            );

            fs.mkdirSync(uploadPath, {
                recursive: true,
            });

            cb(null, uploadPath);

        },

        filename(req, file, cb) {

            cb(
                null,
                generateFileName(
                    file.originalname,
                    folder
                )
            );

        },

    });

    return multer({

        storage,

        limits: {
            fileSize: config.maxSize,
        },

        fileFilter(req, file, cb) {

            if (
                !config.mimeTypes.includes(
                    file.mimetype
                )
            ) {
                return cb(
                    new Error(
                        `Only ${type} files are allowed.`
                    )
                );
            }

            cb(null, true);

        },

    });

};

export default createUpload;








// import multer from "multer";

// import storage from "../utils/uploadConfig.js";

// import {
//     ALLOWED_UPLOAD_FOLDERS,
// } from "../utils/allowedUploadFolders.js";

// const upload = multer({
//     storage,

//     limits: {
//         fileSize: 10 * 1024 * 1024, // 10 MB
//     },

//     fileFilter(req, file, cb) {

//         const folder = req.uploadFolder;

//         if (!folder) {
//             return cb(
//                 new Error("Upload folder not specified.")
//             );
//         }

//         if (
//             !ALLOWED_UPLOAD_FOLDERS.includes(folder)
//         ) {
//             return cb(
//                 new Error("Invalid upload folder.")
//             );
//         }

//         cb(null, true);
//     },
// });

// export const uploadTo = (folder) => {

//     return (req, res, next) => {

//         req.uploadFolder = folder;

//         next();
//     };

// };

// export default upload;