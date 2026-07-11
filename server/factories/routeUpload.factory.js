import createUploadFactory from "./upload.factory.js";
import extractUpload from "../middleware/extractUpload.middleware.js";

const createRouteUpload = ({
    type,
    folder,
    fields,
    options = {},
}) => {

    const upload = createUploadFactory({
        type,
        folder,
        fields: fields.map(name => ({
            name,
            maxCount: 1,
        })),
    });

    const extract = extractUpload(
        fields,
        options
    );

    return [
        upload,
        extract,
    ];

};

export default createRouteUpload;