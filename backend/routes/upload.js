const express = require('express');
const { bucket } = require('../config/firebase');
const { requireAuth } = require('../middleware/auth');
const { imageUpload } = require('../utils/imageMulter');
const { uploadImage, deleteImageByUrl } = require('../utils/imageUpload');

const router = express.Router();

// GET /api/upload (admin only) — every previously uploaded image across all
// folders, newest first. Backs the admin's media library/picker so an image
// can be reused instead of uploaded again each time.
router.get('/', requireAuth, async (req, res) => {
  try {
    const [files] = await bucket.getFiles();
    const items = await Promise.all(
      files.map(async (file) => {
        const [meta] = await file.getMetadata();
        return {
          name: file.name,
          url: `https://storage.googleapis.com/${bucket.name}/${file.name}`,
          size: Number(meta.size) || 0,
          uploadedAt: meta.timeCreated,
        };
      })
    );
    items.sort((a, b) => b.uploadedAt.localeCompare(a.uploadedAt));
    res.status(200).json(items);
  } catch (error) {
    console.error('Error listing uploads:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/upload  (admin only) — multipart/form-data, field name "image"
// Used by every admin form (products, news, references, site content) to
// upload an image and get back a public URL to store on the document.
router.post('/', requireAuth, imageUpload.single('image'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No image file provided' });
    const folder = (req.query.folder || 'uploads').replace(/[^a-z0-9-]/gi, '-');
    const url = await uploadImage(req.file, folder);
    res.status(201).json({ url });
  } catch (error) {
    console.error('Error uploading image:', error);
    res.status(500).json({ message: 'Failed to upload image' });
  }
});

// DELETE /api/upload?url=... (admin only) — best-effort cleanup of an old image
router.delete('/', requireAuth, async (req, res) => {
  try {
    await deleteImageByUrl(req.query.url);
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting image:', error);
    res.status(500).json({ message: 'Failed to delete image' });
  }
});

module.exports = router;
