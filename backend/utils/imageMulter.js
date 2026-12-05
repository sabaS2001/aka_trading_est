const multer = require('multer');

// Separate from the PDF/DOC uploader in server.js (career applications) -
// this one is for image uploads used by the admin (products/news/references/content).
const imageUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only JPG, PNG, WEBP, or SVG images are allowed'));
    }
  },
});

module.exports = { imageUpload };
