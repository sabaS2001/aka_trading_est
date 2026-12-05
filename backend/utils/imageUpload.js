const { randomUUID } = require('crypto');
const { bucket } = require('../config/firebase');

// Uploads a multer in-memory file to Firebase Storage and returns its public URL.
async function uploadImage(file, folder) {
  if (!file) return null;

  const ext = (file.originalname.split('.').pop() || 'jpg').toLowerCase();
  const filePath = `${folder}/${randomUUID()}.${ext}`;
  const blob = bucket.file(filePath);

  await blob.save(file.buffer, {
    metadata: { contentType: file.mimetype },
  });
  await blob.makePublic();

  return `https://storage.googleapis.com/${bucket.name}/${filePath}`;
}

async function uploadImages(files, folder) {
  if (!files || files.length === 0) return [];
  return Promise.all(files.map((file) => uploadImage(file, folder)));
}

// Best-effort delete of a previously-uploaded image, given its public URL.
// Silently no-ops for external URLs (e.g. seeded manufacturer image links).
async function deleteImageByUrl(url) {
  if (!url || !url.includes(`storage.googleapis.com/${bucket.name}/`)) return;
  try {
    const path = url.split(`${bucket.name}/`)[1];
    if (path) await bucket.file(decodeURIComponent(path)).delete();
  } catch (err) {
    console.warn('Could not delete old image:', err.message);
  }
}

module.exports = { uploadImage, uploadImages, deleteImageByUrl };
