const express = require('express');
const { db } = require('../config/firebase');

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

module.exports = router;