const express = require('express');
const { db } = require('../config/firebase');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

// GET /api/references — sorted by display order
router.get('/', async (req, res) => {
  try {
    const snapshot = await db.collection('references').orderBy('order', 'asc').get();
    const references = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.status(200).json(references);
  } catch (error) {
    console.error('Error fetching references:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/references/:id
router.get('/:id', async (req, res) => {
  try {
    const doc = await db.collection('references').doc(req.params.id).get();
    if (!doc.exists) return res.status(404).json({ message: 'Reference not found' });
    res.status(200).json({ id: doc.id, ...doc.data() });
  } catch (error) {
    console.error('Error fetching reference:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/references (admin only)
router.post('/', requireAuth, async (req, res) => {
  try {
    const data = sanitizeReference(req.body);
    if (!data.title) return res.status(400).json({ message: 'title is required' });

    const ref = await db.collection('references').add(data);
    res.status(201).json({ id: ref.id, ...data });
  } catch (error) {
    console.error('Error creating reference:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// PUT /api/references/:id (admin only)
router.put('/:id', requireAuth, async (req, res) => {
  try {
    const data = sanitizeReference(req.body);
    await db.collection('references').doc(req.params.id).set(data, { merge: true });
    res.status(200).json({ id: req.params.id, ...data });
  } catch (error) {
    console.error('Error updating reference:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// DELETE /api/references/:id (admin only)
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    await db.collection('references').doc(req.params.id).delete();
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting reference:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

function sanitizeReference(body) {
  const { title, description, category, imageSrc, imageAlt, order } = body;
  return {
    title,
    description: description || '',
    category: category || 'References',
    imageSrc: imageSrc || '',
    imageAlt: imageAlt || title || '',
    order: Number(order) || 0,
  };
}

module.exports = router;
