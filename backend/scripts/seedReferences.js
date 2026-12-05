// Migrates the reference items that used to be hardcoded in
// frontend/data/reference.ts into the Firestore "references" collection.
const { db } = require('../config/firebase');

const items = [
  {
    imageSrc: '/assets/images/others/cladding.jpg',
    imageAlt: 'AKA Building Cladding',
    category: 'References',
    title: 'AKA Building Cladding',
    description: 'Exclusive HPL colors for cladding: Choose from 12+ shades backed by a 10-year warranty.',
    order: 1,
  },
  {
    imageSrc: '/assets/images/others/secondCladding.jpg',
    imageAlt: 'AKA Building Cladding',
    category: 'References',
    title: 'AKA Building Cladding',
    description: 'Transform your home with HPL cladding – over 12 colors available, guaranteed for 10 years.',
    order: 2,
  },
  {
    imageSrc: '/assets/images/others/thirdCladding.jpg',
    imageAlt: 'AKA Building Cladding',
    category: 'References',
    title: 'AKA Building Cladding',
    description: 'Transform your home with HPL cladding – over 12 colors available, guaranteed for 10 years.',
    order: 3,
  },
  {
    imageSrc: '/assets/images/others/fourthCladding.jpg',
    imageAlt: 'AKA Building Cladding',
    category: 'References',
    title: 'AKA Building Cladding',
    description: 'Exclusive HPL colors for cladding: Choose from 12+ shades backed by a 10-year warranty.',
    order: 4,
  },
  {
    imageSrc: '/assets/images/others/firstWood.jpg',
    imageAlt: 'Wood Industry Supplier',
    category: 'References',
    title: 'Wood Industry Supplier',
    description: 'Transform your home with HPL cladding – over 12 colors available, guaranteed for 10 years.',
    order: 5,
  },
  {
    imageSrc: '/assets/images/others/secondWood.jpg',
    imageAlt: 'Wood Industry Supplier',
    category: 'References',
    title: 'Wood Industry Supplier',
    description: 'Transform your home with HPL cladding – over 12 colors available, guaranteed for 10 years.',
    order: 6,
  },
];

async function seed() {
  console.log('Seeding references...\n');
  for (const item of items) {
    const ref = await db.collection('references').add(item);
    console.log(`  added: ${item.title} (${ref.id})`);
  }
  console.log('\nDone.');
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
