const { auth, db } = require('../config/firebase');

// Verifies the caller is signed in with a real Firebase account (not a
// shared password) and is on the `admins` collection's list of people who
// may edit the site. Mirrors aka_design_center_admin's access model, minus
// the Storage custom claim: every write here goes through this backend's
// own service-account credentials, so Firestore/Storage security rules
// never see the caller directly.
async function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) return res.status(401).json({ message: 'Missing token' });

  try {
    const decoded = await auth.verifyIdToken(token);
    const adminDoc = await db.collection('admins').doc(decoded.uid).get();
    if (!adminDoc.exists) {
      return res.status(403).json({ message: "This account can't edit the website." });
    }
    req.admin = { uid: decoded.uid, email: decoded.email };
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid or expired session. Please log in again.' });
  }
}

module.exports = { requireAuth };
