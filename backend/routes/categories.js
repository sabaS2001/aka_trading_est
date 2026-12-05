const express = require('express');
const { db } = require('../config/firebase');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

// GET /api/categories
router.get('/', async (req, res) => {
  try {
    const snapshot = await db.collection('categories').get();
    const categories = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.status(200).json(categories);
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/categories/:slug
router.get('/:slug', async (req, res) => {
  try {
    const doc = await db.collection('categories').doc(req.params.slug).get();
    if (!doc.exists) return res.status(404).json({ message: 'Category not found' });
    res.status(200).json({ id: doc.id, ...doc.data() });
  } catch (error) {
    console.error('Error fetching category:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/categories (admin only)
router.post('/', requireAuth, async (req, res) => {
  try {
    const { name, slug, order } = req.body;
    if (!name || !slug) return res.status(400).json({ message: 'name and slug are required' });

    const existing = await db.collection('categories').doc(slug).get();
    if (existing.exists) return res.status(409).json({ message: 'A category with this slug already exists' });

    const data = { name, slug, order: Number(order) || 0 };
    await db.collection('categories').doc(slug).set(data);
    res.status(201).json({ id: slug, ...data });
  } catch (error) {
    console.error('Error creating category:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// PUT /api/categories/:slug (admin only)
router.put('/:slug', requireAuth, async (req, res) => {
  try {
    const { name, order } = req.body;
    const data = { name, slug: req.params.slug, order: Number(order) || 0 };
    await db.collection('categories').doc(req.params.slug).set(data, { merge: true });
    res.status(200).json({ id: req.params.slug, ...data });
  } catch (error) {
    console.error('Error updating category:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// DELETE /api/categories/:slug (admin only)
router.delete('/:slug', requireAuth, async (req, res) => {
  try {
    await db.collection('categories').doc(req.params.slug).delete();
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting category:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
