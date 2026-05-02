const express = require('express');
const { db } = require('../config/firebase');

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

module.exports = router;