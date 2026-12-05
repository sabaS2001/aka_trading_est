const express = require('express');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

// GET /api/auth/me — confirms the signed-in Firebase account is on the
// admins list. Login itself happens client-side via the Firebase Auth SDK;
// this is just the "am I still allowed in" check the admin app runs after.
router.get('/me', requireAuth, (req, res) => {
  res.status(200).json({ email: req.admin.email });
});

module.exports = router;
