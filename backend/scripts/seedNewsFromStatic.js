const { db } = require('../config/firebase');

// Migrates the frontend's old hardcoded News articles (frontend/data/news.ts)
// into the real `news` collection the admin panel (admin.aka-trading.com)
// and GET /api/news both read from, so the News page shows genuine
// admin-managed content instead of silently falling back to static data.

const MONTHS = {
  JAN: 0, FEB: 1, MAR: 2, APR: 3, MAY: 4, JUN: 5,
  JUL: 6, AUG: 7, SEPT: 8, SEP: 8, OCT: 9, NOV: 10, DEC: 11,
};

function toPublishedAt(dateNum, dateYear) {
  const [monthAbbr, year] = dateYear.split(' ');
  const month = MONTHS[monthAbbr.toUpperCase()];
  return new Date(Date.UTC(Number(year), month, Number(dateNum))).toISOString();
}

const articles = [
  {
    id: 'news-1',
    title: '2023 Window Door & Glass Exhibition Istanbul - Turkey',
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    imageSrc: '/assets/images/news/firstNews.png',
    imageAlt: '2023 Window Door & Glass Exhibition Istanbul - Turkey',
    publishedAt: toPublishedAt('11', 'SEPT 2023'),
  },
  {
    id: 'news-2',
    title: 'Training in Koronospan Design Center Sofia',
    description:
      'The company AKA Trading, which is the distributor of Kronoshpan for Jordan, was with us. The purpose of their visit was to train their sales team. Presented were: Our Kronobuild raw non-laminated board collection, Kronodesign laminated boards, our new global collection Trends Origin Stories, as well as an introduction to the company as a global producer of wood-based materials.',
    imageSrc: '/assets/images/news/secondNews.png',
    imageAlt: 'Training in Koronospan Design Center Sofia',
    publishedAt: toPublishedAt('11', 'SEPT 2023'),
  },
  {
    id: 'news-3',
    title: 'Amman Event AKA Trading Est - Koronospan 2023',
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    imageSrc: '/assets/images/news/thirdNews.png',
    imageAlt: 'Amman Event AKA Trading Est - Koronospan 2023',
    publishedAt: toPublishedAt('11', 'SEPT 2023'),
  },
];

async function seed() {
  console.log('🌱 Seeding news articles into the admin-managed `news` collection...\n');

  for (const { id, ...data } of articles) {
    await db.collection('news').doc(id).set(data);
    console.log(`  ✅ ${data.title}`);
  }

  console.log('\n✨ Done! These now show up via GET /api/news and in admin.aka-trading.com.');
  console.log('   Note: articles 1 and 3 still carry their original Lorem Ipsum placeholder text — worth replacing with real copy via the admin.');
  process.exit(0);
}

seed().catch((err) => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
