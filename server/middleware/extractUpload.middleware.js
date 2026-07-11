import extractUploadedFiles from "../utils/extractUploadedFiles.js";

const extractUpload = (fields, options = {}) => {

    return (req, res, next) => {

        req.body = extractUploadedFiles(
            req,
            fields,
            options
        );

        next();
    };

};

export default extractUpload;