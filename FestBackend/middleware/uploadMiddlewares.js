const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('../config/cloudinary');

// Set up Cloudinary storage
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'fest-status-app', // 📁 Folder name in Cloudinary
    allowed_formats: ['jpg', 'png', 'mp4', 'mov', 'mp3', 'wav', 'm4a'], // You can customize this
    resource_type: 'auto', // auto handles images & videos both
  },
});

const parser = multer({ storage: storage });

module.exports = parser;
