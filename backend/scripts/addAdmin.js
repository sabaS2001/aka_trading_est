// Gives a real Firebase account permission to use the admin dashboard.
// Usage:   node scripts/addAdmin.js --email you@example.com
//
// Creates the Firebase Auth account if it doesn't exist yet, adds it to the
// `admins` Firestore collection (which backend/middleware/auth.js checks on
// every write), and prints a link to set its password.
// Safe to run again for the same email — it just confirms access.
const { FieldValue } = require('firebase-admin/firestore');
const { auth, db } = require('../config/firebase');

const emailIndex = process.argv.indexOf('--email');
const email = emailIndex !== -1 ? process.argv[emailIndex + 1] : null;

if (!email) {
  console.error('Usage: node scripts/addAdmin.js --email you@example.com');
  process.exit(1);
}

async function run() {
  let user;
  let created = false;
  try {
    user = await auth.getUserByEmail(email);
  } catch (error) {
    if (error.code !== 'auth/user-not-found') throw error;
    user = await auth.createUser({ email });
    created = true;
  }

  await db.doc(`admins/${user.uid}`).set({ email, addedAt: FieldValue.serverTimestamp() });

  console.log(`${email} ${created ? 'created' : 'already existed'} and can now log in to the admin dashboard.`);
  if (created) {
    const link = await auth.generatePasswordResetLink(email);
    console.log(`\nOpen this link to set a password:\n${link}`);
  }
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
