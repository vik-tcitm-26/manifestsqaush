import path from "path";
import crypto from "crypto";

const generateFileName = (
    originalName,
    prefix = ""
) => {

    const extension = path.extname(originalName).toLowerCase();

    const unique = crypto.randomUUID();

    return prefix
        ? `${prefix}-${unique}${extension}`
        : `${unique}${extension}`;
};

export default generateFileName;







// import path from "path";
// import crypto from "crypto";

// const generateFileName = (originalName) => {

//     const extension = path.extname(originalName).toLowerCase();

//     return `${crypto.randomUUID()}${extension}`;

// };

// export default generateFileName;