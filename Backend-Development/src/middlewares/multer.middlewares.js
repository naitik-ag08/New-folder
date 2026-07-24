import multer from "multer";

/**
 * Configure Multer Disk Storage.
 * Defines where incoming files are temporarily saved on the server's local disk
 * and what they should be named before uploading them to Cloudinary.
 */
const storage = multer.diskStorage({
    // Step 1: Define the destination folder on the server
    destination: function (req, file, cb) {
        // cb(error, path): null means no error, save inside public/temp
        cb(null, './public/temp')
    },

    // Step 2: Define the saved file's name
    filename: function (req, file, cb) {
        // Preserves the user's original file name (e.g., profile-pic.jpg)
        cb(null, file.originalname)
    }
})

// Export the middleware instance wrapped with the disk storage engine configuration
export const upload = multer({ storage })