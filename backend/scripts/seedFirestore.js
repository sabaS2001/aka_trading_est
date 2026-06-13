const {
    db
} = require('../config/firebase');



const products = [

    // ── MDF
    {
        slug: 'silirub-s',
        title: 'Silirub S',
        image: "https://www.soudal.co.uk/sites/default/files/styles/product_image_700x525/public/soudal_api/image/12557/E0012557.jpg.webp?itok=3vYLbwgJ",
        thumbnails: [{
            url: 'https://www.soudal.co.uk/sites/default/files/styles/product_image_700x525/public/soudal_api/image/12557/E0012557.jpg.webp?itok=3vYLbwgJ',
            label: 'Silirub S',
            type: 'image'
        }, ],
        description: 'Silirub S is a high-quality, elastic, one-component silicone joint sealant. It is a general-purpose acetoxy sanitary silicone that offers excellent adhesion to many common construction materials, including glass, ceramic, porcelain, metals, and wood. The sealant is mould-resistant, UV-resistant, weather-resistant, and remains permanently elastic after curing, making it suitable for both interior and exterior applications. It is designed for sealing joints in bathrooms, kitchens, sanitary areas, glazing applications, and other areas exposed to moisture and temperature variations.',
        applications: 'Silirub S is primarily used for sealing joints in sanitary areas such as bathrooms, kitchens, showers, baths, washbasins, and toilets. It is suitable for waterproof sealing around ceramic tiles, glass, glazed surfaces, and other non-porous materials. The sealant is also used in glazing and general construction applications where a flexible, durable, and weather-resistant seal is required. Thanks to its resistance to moisture, UV exposure, and temperature variations, it is suitable for both interior and exterior sealing applications.',
        categorySlug: 'construction-materials',
        categoryName: 'Construction Materials',
        subcategorySlug: 'sealants',
        subcategoryName: 'Sealants',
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