const express = require('express');
const { db } = require('../config/firebase');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

// GET /api/subcategories?categorySlug=cladding
router.get('/', async (req, res) => {
  try {
    const { categorySlug } = req.query;

    let query = db.collection('subcategories');
    if (categorySlug) query = query.where('categorySlug', '==', categorySlug);

    const snapshot = await query.get();
    const subcategories = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.status(200).json(subcategories);
  } catch (error) {
    console.error('Error fetching subcategories:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/subcategories/:slug
router.get('/:slug', async (req, res) => {
  try {
    const doc = await db.collection('subcategories').doc(req.params.slug).get();
    if (!doc.exists) return res.status(404).json({ message: 'Subcategory not found' });
    res.status(200).json({ id: doc.id, ...doc.data() });
  } catch (error) {
    console.error('Error fetching subcategory:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/subcategories (admin only)
router.post('/', requireAuth, async (req, res) => {
  try {
    const { name, slug, categorySlug, categoryName } = req.body;
    if (!name || !slug || !categorySlug || !categoryName) {
      return res.status(400).json({ message: 'name, slug, categorySlug and categoryName are required' });
    }

    const existing = await db.collection('subcategories').doc(slug).get();
    if (existing.exists) return res.status(409).json({ message: 'A subcategory with this slug already exists' });

    const data = { name, slug, categorySlug, categoryName };
    await db.collection('subcategories').doc(slug).set(data);
    res.status(201).json({ id: slug, ...data });
  } catch (error) {
    console.error('Error creating subcategory:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// PUT /api/subcategories/:slug (admin only)
router.put('/:slug', requireAuth, async (req, res) => {
  try {
    const { name, categorySlug, categoryName } = req.body;
    const data = { name, slug: req.params.slug, categorySlug, categoryName };
    await db.collection('subcategories').doc(req.params.slug).set(data, { merge: true });
    res.status(200).json({ id: req.params.slug, ...data });
  } catch (error) {
    console.error('Error updating subcategory:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// DELETE /api/subcategories/:slug (admin only)
router.delete('/:slug', requireAuth, async (req, res) => {
  try {
    await db.collection('subcategories').doc(req.params.slug).delete();
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting subcategory:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
