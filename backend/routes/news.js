const express = require('express');
const { db } = require('../config/firebase');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

// GET /api/news — sorted newest first
router.get('/', async (req, res) => {
  try {
    const snapshot = await db.collection('news').orderBy('publishedAt', 'desc').get();
    const news = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.status(200).json(news);
  } catch (error) {
    console.error('Error fetching news:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/news/:id
router.get('/:id', async (req, res) => {
  try {
    const doc = await db.collection('news').doc(req.params.id).get();
    if (!doc.exists) return res.status(404).json({ message: 'News item not found' });
    res.status(200).json({ id: doc.id, ...doc.data() });
  } catch (error) {
    console.error('Error fetching news item:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/news (admin only)
router.post('/', requireAuth, async (req, res) => {
  try {
    const data = sanitizeNews(req.body);
    if (!data.title) return res.status(400).json({ message: 'title is required' });

    const ref = await db.collection('news').add(data);
    res.status(201).json({ id: ref.id, ...data });
  } catch (error) {
    console.error('Error creating news item:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// PUT /api/news/:id (admin only)
router.put('/:id', requireAuth, async (req, res) => {
  try {
    const data = sanitizeNews(req.body);
    await db.collection('news').doc(req.params.id).set(data, { merge: true });
    res.status(200).json({ id: req.params.id, ...data });
  } catch (error) {
    console.error('Error updating news item:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// DELETE /api/news/:id (admin only)
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    await db.collection('news').doc(req.params.id).delete();
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting news item:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

function sanitizeNews(body) {
  const { title, description, imageSrc, imageAlt, publishedAt } = body;
  return {
    title,
    description: description || '',
    imageSrc: imageSrc || '',
    imageAlt: imageAlt || title || '',
    publishedAt: publishedAt || new Date().toISOString(),
  };
}

module.exports = router;
