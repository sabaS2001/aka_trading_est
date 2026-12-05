// Migrates the news items that used to be hardcoded in
// frontend/src/pages/news/news.tsx into the Firestore "news" collection,
// so the admin dashboard starts out managing the site's real content.
const { db } = require('../config/firebase');

const items = [
  {
    title: '2023 Window Door & Glass Exhibition Istanbul - Turkey',
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    imageSrc: '/assets/images/news/firstNews.png',
    imageAlt: '2023 Window Door & Glass Exhibition Istanbul - Turkey',
    publishedAt: '2023-09-11T00:00:00.000Z',
  },
  {
    title: 'Training in Koronospan Design Center Sofia',
    description:
      'The company AKA Trading, which is the distributor of Kronoshpan for Jordan, was with us. The purpose of their visit was to train their sales team. Presented were: Our Kronobuild raw non-laminated board collection, Kronodesign laminated boards, our new global collection Trends Origin Stories, as well as an introduction to the company as a global producer of wood-based materials.',
    imageSrc: '/assets/images/news/secondNews.png',
    imageAlt: 'Training in Koronospan Design Center Sofia',
    publishedAt: '2023-09-10T00:00:00.000Z',
  },
  {
    title: 'Amman Event AKA Trading Est - Koronospan 2023',
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    imageSrc: '/assets/images/news/thirdNews.png',
    imageAlt: 'Amman Event AKA Trading Est - Koronospan 2023',
    publishedAt: '2023-09-09T00:00:00.000Z',
  },
];

async function seed() {
  console.log('Seeding news...\n');
  for (const item of items) {
    const ref = await db.collection('news').add(item);
    console.log(`  added: ${item.title} (${ref.id})`);
  }
  console.log('\nDone.');
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
