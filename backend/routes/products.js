const express = require('express');
const { db } = require('../config/firebase');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

// GET /api/products?subcategorySlug=adhesive&categorySlug=construction-materials
router.get('/', async (req, res) => {
  try {
    const { subcategorySlug, categorySlug } = req.query;

    let query = db.collection('products');
    if (subcategorySlug) query = query.where('subcategorySlug', '==', subcategorySlug);
    if (categorySlug) query = query.where('categorySlug', '==', categorySlug);

    const snapshot = await query.get();
    const products = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.status(200).json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/products/:slug  — single product by slug (used in ProductDetail page)
router.get('/:slug', async (req, res) => {
  try {
    const doc = await db.collection('products').doc(req.params.slug).get();
    if (!doc.exists) return res.status(404).json({ message: 'Product not found' });
    res.status(200).json({ id: doc.id, ...doc.data() });
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/products (admin only)
// Body is plain JSON; any images are uploaded beforehand via POST /api/upload
// and their returned URLs are sent here as `image` / `thumbnails[].url`.
router.post('/', requireAuth, async (req, res) => {
  try {
    const { slug, title } = req.body;
    if (!slug || !title) return res.status(400).json({ message: 'slug and title are required' });

    const existing = await db.collection('products').doc(slug).get();
    if (existing.exists) return res.status(409).json({ message: 'A product with this slug already exists' });

    const data = sanitizeProduct(req.body);
    await db.collection('products').doc(slug).set(data);
    res.status(201).json({ id: slug, ...data });
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// PUT /api/products/:slug (admin only)
router.put('/:slug', requireAuth, async (req, res) => {
  try {
    const data = sanitizeProduct(req.body);
    await db.collection('products').doc(req.params.slug).set(data, { merge: true });
    res.status(200).json({ id: req.params.slug, ...data });
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// DELETE /api/products/:slug (admin only)
router.delete('/:slug', requireAuth, async (req, res) => {
  try {
    await db.collection('products').doc(req.params.slug).delete();
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

function sanitizeProduct(body) {
  const {
    title, subtitle, image, thumbnails, decors, description,
    instructions, applications, featuredProperties,
    categoryName, categorySlug, subcategoryName, subcategorySlug,
  } = body;

  return {
    title,
    subtitle: subtitle || '',
    image: image || '',
    thumbnails: Array.isArray(thumbnails) ? thumbnails : [],
    decors: Array.isArray(decors) ? decors : [],
    description: description || '',
    instructions: instructions || '',
    applications: applications || '',
    featuredProperties: Array.isArray(featuredProperties) ? featuredProperties : [],
    categoryName: categoryName || '',
    categorySlug: categorySlug || '',
    subcategoryName: subcategoryName || '',
    subcategorySlug: subcategorySlug || '',
  };
}

module.exports = router;
