const { db } = require('../config/firebase');

const IMG = '/assets/images/Items/construction/waterproofing_new';

const products = [
    {
        slug: 'soudagum-hydro',
        title: 'Soudagum Hydro',
        image: `${IMG}/soudagum-hydro-1.jpg`,
        thumbnails: [
            { url: `${IMG}/soudagum-hydro-1.jpg`, label: 'Soudagum Hydro', type: 'image' },
        ],
        description: 'An elastic, fully watertight membrane that bonds firmly to most substrates — even older or damp ones — without needing a primer. Its grey, trowel- or brush-applied coating is ideal for sealing roofs, gutters, and other exposed surfaces against water ingress.',
        categorySlug: 'construction-materials',
        categoryName: 'Construction Materials',
        subcategorySlug: 'waterproofing',
        subcategoryName: 'Waterproofing',
    },
    {
        slug: 'everfast-ads-max',
        title: 'Everfast ADS MAX',
        image: `${IMG}/everfast-ads-max-1.jpg`,
        thumbnails: [
            { url: `${IMG}/everfast-ads-max-1.jpg`, label: 'Everfast ADS MAX', type: 'image' },
        ],
        description: 'A self-adhesive aluminum-butyl waterproofing tape with exceptionally strong adherence and tear resistance, applied cold with no bitumen or tar. It bonds to metal, wood, glass, plastic, PVC, polycarbonate, insulation, slate, tile, and concrete, and withstands temperatures from -30°C to +90°C.',
        categorySlug: 'construction-materials',
        categoryName: 'Construction Materials',
        subcategorySlug: 'waterproofing',
        subcategoryName: 'Waterproofing',
    },
    {
        slug: 'everfast-porossil',
        title: 'Everfast Porossil',
        image: `${IMG}/everfast-porossil-1.jpg`,
        thumbnails: [
            { url: `${IMG}/everfast-porossil-1.jpg`, label: 'Everfast Porossil', type: 'image' },
            { url: `${IMG}/everfast-porossil-2.jpg`, label: 'Everfast Porossil', type: 'image' },
            { url: `${IMG}/everfast-porossil-3.jpg`, label: 'Everfast Porossil', type: 'image' },
        ],
        description: 'A colorless, silicone-based water repellent for waterproofing walls and façades, including concrete, fiber-cement, and hydraulic renders. It blocks water penetration while letting the substrate breathe, reducing surface porosity and improving thermal insulation.',
        categorySlug: 'construction-materials',
        categoryName: 'Construction Materials',
        subcategorySlug: 'waterproofing',
        subcategoryName: 'Waterproofing',
    },
];

async function seed() {
    console.log('🌱 Seeding waterproofing products...\n');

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
