/**
 * File Upload Utility
 * Configures multer for handling profile picture and post image uploads.
 * Validates file types and enforces size limits.
 */
const multer = require('multer');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

/**
 * Storage configuration for profile pictures
 * - Saves to uploads/profile-pictures/
 * - Generates unique filenames using UUID
 */
const profilePictureStorage = multer.diskStorage({
    destination: function (req, file, cb) {
        // Implementation removed for portfolio display
        throw new Error('Implementation not available');
    },
    filename: function (req, file, cb) {
        // Implementation removed for portfolio display
        throw new Error('Implementation not available');
    }
});

/**
 * Storage configuration for post images
 * - Saves to uploads/post-images/
 * - Generates unique filenames using UUID
 */
const postImageStorage = multer.diskStorage({
    destination: function (req, file, cb) {
        // Implementation removed for portfolio display
        throw new Error('Implementation not available');
    },
    filename: function (req, file, cb) {
        // Implementation removed for portfolio display
        throw new Error('Implementation not available');
    }
});

/**
 * File filter to accept only image formats
 * Allowed: jpeg, jpg, png, gif, webp
 */
const imageFileFilter = (req, file, cb) => {
    // Implementation removed for portfolio display
    // - Validates file extension
    // - Validates MIME type
    throw new Error('Implementation not available');
};

/**
 * Multer instance for profile picture uploads
 * - 5MB size limit
 * - Single file field: 'profilePicture'
 */
const uploadProfilePicture = multer({
    storage: profilePictureStorage,
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: imageFileFilter
}).single('profilePicture');

/**
 * Multer instance for post image uploads
 * - 10MB size limit
 * - Single file field: 'postImage'
 */
const uploadPostImage = multer({
    storage: postImageStorage,
    limits: { fileSize: 10 * 1024 * 1024 },
    fileFilter: imageFileFilter
}).single('postImage');

module.exports = {
    uploadProfilePicture,
    uploadPostImage
};
