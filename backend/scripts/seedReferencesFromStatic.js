const { db } = require('../config/firebase');

// Migrates the frontend's old hardcoded References (frontend/data/reference.ts)
// into the real `references` collection the admin panel (admin.aka-trading.com)
// and GET /api/references both read from. `order` is required — GET
// /api/references sorts by it, and Firestore's orderBy silently excludes any
// doc missing the field entirely.

const references = [
  {
    id: 'reference-1',
    order: 0,
    imageSrc: '/assets/images/others/cladding.jpg',
    imageAlt: 'AKA Building Cladding',
    category: 'References',
    title: 'AKA Building Cladding',
    description: 'Exclusive HPL colors for cladding: Choose from 12+ shades backed by a 10-year warranty.',
  },
  {
    id: 'reference-2',
    order: 1,
    imageSrc: '/assets/images/others/secondCladding.jpg',
    imageAlt: 'AKA Building Cladding',
    category: 'References',
    title: 'AKA Building Cladding',
    description: 'Transform your home with HPL cladding – over 12 colors available, guaranteed for 10 years.',
  },
  {
    id: 'reference-3',
    order: 2,
    imageSrc: '/assets/images/others/thirdCladding.jpg',
    imageAlt: 'AKA Building Cladding',
    category: 'References',
    title: 'AKA Building Cladding',
    description: 'Transform your home with HPL cladding – over 12 colors available, guaranteed for 10 years.',
  },
  {
    id: 'reference-4',
    order: 3,
    imageSrc: '/assets/images/others/fourthCladding.jpg',
    imageAlt: 'AKA Building Cladding',
    category: 'References',
    title: 'AKA Building Cladding',
    description: 'Exclusive HPL colors for cladding: Choose from 12+ shades backed by a 10-year warranty.',
  },
  {
    id: 'reference-5',
    order: 4,
    imageSrc: '/assets/images/others/firstWood.jpg',
    imageAlt: 'Wood Industry Supplier',
    category: 'References',
    title: 'Wood Industry Supplier',
    description: 'Transform your home with HPL cladding – over 12 colors available, guaranteed for 10 years.',
  },
  {
    id: 'reference-6',
    order: 5,
    imageSrc: '/assets/images/others/secondWood.jpg',
    imageAlt: 'Wood Industry Supplier',
    category: 'References',
    title: 'Wood Industry Supplier',
    description: 'Transform your home with HPL cladding – over 12 colors available, guaranteed for 10 years.',
  },
  {
    id: 'reference-7',
    order: 6,
    imageSrc: '/assets/images/others/secondWood.jpg',
    imageAlt: 'Wood Industry Supplier',
    category: 'References',
    title: 'Wood Industry Supplier',
    description: 'Transform your home with HPL cladding – over 12 colors available, guaranteed for 10 years.',
  },
  {
    id: 'reference-8',
    order: 7,
    imageSrc: '/assets/images/others/secondWood.jpg',
    imageAlt: 'Wood Industry Supplier',
    category: 'References',
    title: 'Wood Industry Supplier',
    description: 'Transform your home with HPL cladding – over 12 colors available, guaranteed for 10 years.',
  },
];

async function seed() {
  console.log('🌱 Seeding references into the admin-managed `references` collection...\n');

  for (const { id, ...data } of references) {
    await db.collection('references').doc(id).set(data);
    console.log(`  ✅ ${data.title} (order ${data.order})`);
  }

  console.log('\n✨ Done! These now show up via GET /api/references and in admin.aka-trading.com.');
  console.log('   Note: entries 2, 3, 5, 6, 7, 8 all still share the same generic placeholder description — worth writing real copy for each via the admin.');
  process.exit(0);
}

seed().catch((err) => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
