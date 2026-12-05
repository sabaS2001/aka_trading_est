const { db } = require('../config/firebase');

const description =
    'This HPL cladding panel pairs a richly detailed décor with a weather-resistant, UV-stable surface engineered to resist fading, warping, and moisture over years of exterior exposure. Lightweight yet highly durable, it installs easily on facades, balconies, and other outdoor cladding projects where lasting good looks and performance both matter.';

async function run() {
    console.log('✍️  Updating cladding swatch descriptions...\n');

    for (let i = 1; i <= 13; i++) {
        const slug = `cladding-swatch-${i}`;
        await db.collection('products').doc(slug).update({ description });
        console.log(`  ✅ ${slug}`);
    }

    console.log('\n✨ Done!');
    process.exit(0);
}

run().catch((err) => {
    console.error('❌ Update failed:', err);
    process.exit(1);
});
