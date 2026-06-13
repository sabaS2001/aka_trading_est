const {
    db
} = require('../config/firebase');



const products = [

    // ── MDF
    {
        slug: 'jowocoll-103-30',
        title: 'Jowacoll 103.30',
        image: 'https://images.jdmagicbox.com/quickquotes/images_main/jowacoll-110-40-2012092935-a0cnebza.jpg',
        thumbnails: [{
                url: 'https://images.jdmagicbox.com/quickquotes/images_main/jowacoll-110-40-2012092935-a0cnebza.jpg',
                label: 'Jowacoll 103.30',
                type: 'image'
            },
        ],
        description: 'Jowacoll® 103.30 is a high-performance PVAc adhesive designed for bonding hardwood, softwood, and wood-based materials exposed to demanding conditions. It offers excellent water and heat resistance, fast initial strength, and short processing times, making it ideal for efficient manufacturing. Suitable for furniture production, flat lamination, window frame components, and ship interior applications, it delivers reliable and durable bonding performance.',
        applications: 'Furniture manufacturing, wood panel lamination, window frame production, ship interior finishing, and bonding of hardwood, softwood, and wood-based materials.',
        categorySlug: 'wood-industry-suppliers',
        categoryName: 'Wood Industry Suppliers',
        subcategorySlug: 'wood-adhesives',
        subcategoryName: 'Wood Adhesives',
    },
];

// ─── SEED FUNCTION ────────────────────────────────────────────
async function seed() {
    console.log('🌱 Seeding Firestore...\n');


    console.log('\n📦 Seeding products...');
    for (const product of products) {
        await db.collection('products').doc(product.slug).set(product);
        console.log(`  ✅ ${product.title}`);
    }

    console.log('\n✨ Seeding complete!');
    process.exit(0);
}

seed().catch(err => {
    console.error('❌ Seed failed:', err);
    process.exit(1);
});