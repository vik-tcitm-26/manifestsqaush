export const UPLOAD_FOLDERS = {
    images: [
        "blogs",
        "clubs",
        "events",
        "gallery",
        "people",
        "programs",
        "sponsors",
    ],

    videos: [
        "community",
        "events",
        "training",
    ],
};

export const isValidUploadFolder = (type, folder) => {
    return (
        UPLOAD_FOLDERS[type]?.includes(folder) || false
    );
};