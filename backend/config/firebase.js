require('dotenv').config();
const { initializeApp, cert } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');
const { getStorage } = require('firebase-admin/storage');
const { getAuth } = require('firebase-admin/auth');

// Build the service account from the individual env vars (Render and
// local .env both set these three separately rather than one JSON blob).
// Normalize the private key defensively: depending on how the .env file
// was edited, it may have literal "\n" sequences instead of real newlines,
// and/or stray leading/trailing characters left over from copying the
// "private_key": "...", line straight out of the downloaded service
// account JSON (its wrapping quotes and trailing comma included).
function normalizePrivateKey(key) {
  if (!key) return key;
  let normalized = key.trim();
  if (normalized.endsWith(',')) {
    normalized = normalized.slice(0, -1).trim();
  }
  if (normalized.startsWith('"') || normalized.startsWith("'")) {
    normalized = normalized.slice(1);
  }
  if (normalized.endsWith('"') || normalized.endsWith("'")) {
    normalized = normalized.slice(0, -1);
  }
  return normalized.replace(/\\n/g, '\n').replace(/\r/g, '');
}

const serviceAccount = {
  projectId: process.env.FIREBASE_PROJECT_ID,
  clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
  privateKey: normalizePrivateKey(process.env.FIREBASE_PRIVATE_KEY),
};

initializeApp({
  credential: cert(serviceAccount),
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET || `${serviceAccount.projectId}.appspot.com`,
});

const db = getFirestore();
const bucket = getStorage().bucket();
const auth = getAuth();

module.exports = { db, bucket, auth };
