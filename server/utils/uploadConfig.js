export const IMAGE_UPLOAD = {
    mimeTypes: [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/webp",
        "image/svg+xml",
    ],

    maxSize: 5 * 1024 * 1024, // 5 MB
};

export const VIDEO_UPLOAD = {
    mimeTypes: [
        "video/mp4",
        "video/webm",
        "video/quicktime", // .mov
    ],
    maxSize: 25 * 1024 * 1024, //25MB
    // maxSize: 200 * 1024 * 1024, // 200 MB
};