const { db } = require('../config/firebase');

// 13 HPL/cladding décor swatches supplied directly as images (no product
// names/codes given), placed under the existing Building Cladding Materials
// → Exterior Cladding subcategory as generic numbered placeholders, per
// user instruction, to be renamed properly later.
const products = [];
for (let i = 1; i <= 13; i++) {
    products.push({
        slug: `cladding-swatch-${i}`,
        title: `Cladding Swatch ${i}`,
        image: `/assets/images/Items/cladding/swatch-${i}.jpg`,
        thumbnails: [{
            url: `/assets/images/Items/cladding/swatch-${i}.jpg`,
            label: `Cladding Swatch ${i}`,
            type: 'image',
        }],
        description: 'Placeholder entry for a building cladding décor swatch. Replace this title and description with the correct product name and details.',
        categorySlug: 'building-cladding-materials',
        categoryName: 'Building Cladding Materials',
        subcategorySlug: 'exterior-cladding',
        subcategoryName: 'Exterior Cladding',
    });
}

async function seed() {
    console.log('🌱 Seeding cladding swatch products...\n');

    for (const product of products) {
        await db.collection('products').doc(product.slug).set(product);
        console.log(`  ✅ ${product.title}`);
    }

    console.log('\n✨ Seeding complete!');
    process.exit(0);
}

seed().catch((err) => {
    console.error('❌ Seed failed:', err);
    process.exit(1);
});
