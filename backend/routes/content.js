const express = require('express');
const { FieldValue } = require('firebase-admin/firestore');
const { db } = require('../config/firebase');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

// Site content is a free-form key/value store: each document is one
// editable "section" of the public site (a hero banner, an intro block,
// etc.), keyed by a short slug like "home-hero" or "about-intro".
// The admin's Site Content page lists/edits these; the public site reads
// a section by key and falls back to its own hardcoded copy if missing.
//
// Every save also writes a snapshot to `content_versions`, so the admin's
// History page can show recent changes and restore an older one — mirrors
// aka_design_center_admin's versions collection, scoped to this content
// store (products/news/references are separate catalog documents and
// aren't versioned the same way).

const MAX_VERSIONS = 200;

async function recordVersion(key, data, savedBy) {
  await db.collection('content_versions').add({
    key,
    data,
    savedAt: FieldValue.serverTimestamp(),
    savedBy,
  });
  const extra = await db
    .collection('content_versions')
    .orderBy('savedAt', 'desc')
    .offset(MAX_VERSIONS)
    .limit(50)
    .get();
  await Promise.all(extra.docs.map((doc) => doc.ref.delete()));
}

// GET /api/content/_versions (admin only) — recent saves across every
// section, newest first. Registered before /:key so "_versions" isn't
// swallowed as a section key.
router.get('/_versions', requireAuth, async (req, res) => {
  try {
    const snapshot = await db.collection('content_versions').orderBy('savedAt', 'desc').limit(100).get();
    const versions = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    res.status(200).json(versions);
  } catch (error) {
    console.error('Error fetching content history:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/content/_versions/:id/restore (admin only)
router.post('/_versions/:id/restore', requireAuth, async (req, res) => {
  try {
    const versionDoc = await db.collection('content_versions').doc(req.params.id).get();
    if (!versionDoc.exists) return res.status(404).json({ message: 'That version no longer exists' });

    const { key, data } = versionDoc.data();
    await db.collection('content').doc(key).set(data, { merge: true });
    await recordVersion(key, data, req.admin.email);
    res.status(200).json({ key, ...data });
  } catch (error) {
    console.error('Error restoring content version:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/content — list every section (used by the admin list page)
router.get('/', async (req, res) => {
  try {
    const snapshot = await db.collection('content').get();
    const sections = snapshot.docs.map(doc => ({ key: doc.id, ...doc.data() }));
    res.status(200).json(sections);
  } catch (error) {
    console.error('Error fetching content sections:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/content/:key — a single section (used by the public site)
router.get('/:key', async (req, res) => {
  try {
    const doc = await db.collection('content').doc(req.params.key).get();
    if (!doc.exists) return res.status(404).json({ message: 'Content section not found' });
    res.status(200).json({ key: doc.id, ...doc.data() });
  } catch (error) {
    console.error('Error fetching content section:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// PUT /api/content/:key (admin only) — creates the section if it doesn't exist yet
router.put('/:key', requireAuth, async (req, res) => {
  try {
    const { label, title, subtitle, body, image } = req.body;
    const data = {
      label: label || req.params.key,
      title: title || '',
      subtitle: subtitle || '',
      body: body || '',
      image: image || '',
    };
    await db.collection('content').doc(req.params.key).set(data, { merge: true });
    await recordVersion(req.params.key, data, req.admin.email);
    res.status(200).json({ key: req.params.key, ...data });
  } catch (error) {
    console.error('Error updating content section:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// DELETE /api/content/:key (admin only)
router.delete('/:key', requireAuth, async (req, res) => {
  try {
    await db.collection('content').doc(req.params.key).delete();
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting content section:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
