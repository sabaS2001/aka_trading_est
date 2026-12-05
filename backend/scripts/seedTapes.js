const { db } = require('../config/firebase');

const IMG = '/assets/images/Items/construction/tapes_new';

const products = [
    {
        slug: 'pvc-tape',
        title: 'PVC Tape',
        image: `${IMG}/pvc-blue-1.jpg`,
        thumbnails: [
            { url: `${IMG}/pvc-blue-1.jpg`, label: 'Blue', type: 'image' },
            { url: `${IMG}/pvc-red-1.jpg`, label: 'Red', type: 'image' },
            { url: `${IMG}/pvc-black-1.jpg`, label: 'Black', type: 'image' },
        ],
        description: 'A flexible PVC wrapping tape with strong, long-lasting adhesion, suitable for air-conditioning, HVAC, and general indoor or outdoor wrapping applications. Available in multiple colors for easy identification and labeling on site.',
        categorySlug: 'construction-materials',
        categoryName: 'Construction Materials',
        subcategorySlug: 'tapes',
        subcategoryName: 'Tapes',
    },
    {
        slug: 'aluminum-tape',
        title: 'Aluminum Tape',
        image: `${IMG}/aluminum-1.jpg`,
        thumbnails: [
            { url: `${IMG}/aluminum-1.jpg`, label: 'Aluminum Tape', type: 'image' },
            { url: `${IMG}/aluminum-2.jpg`, label: 'Aluminum Tape', type: 'image' },
        ],
        description: 'A pure aluminum foil tape with a strong acrylic adhesive, offering excellent heat reflection and resistance to moisture, UV exposure, and temperature extremes. Commonly used for sealing and reinforcing HVAC ducting and insulation joints.',
        categorySlug: 'construction-materials',
        categoryName: 'Construction Materials',
        subcategorySlug: 'tapes',
        subcategoryName: 'Tapes',
    },
    {
        slug: 'duct-tape',
        title: 'Duct Tape',
        image: `${IMG}/duct-tape-1.jpg`,
        thumbnails: [
            { url: `${IMG}/duct-tape-1.jpg`, label: 'Duct Tape', type: 'image' },
        ],
        description: 'A high-quality PVC duct tape built for easy tearing and dependable hold across general-purpose sealing, bundling, and repair tasks. Durable and weather-resistant, it performs reliably in both indoor and outdoor conditions.',
        categorySlug: 'construction-materials',
        categoryName: 'Construction Materials',
        subcategorySlug: 'tapes',
        subcategoryName: 'Tapes',
    },
    {
        slug: 'fsk-aluminum-tape',
        title: 'FSK/Alum Tape',
        image: `${IMG}/fsk-aluminum-1.jpg`,
        thumbnails: [
            { url: `${IMG}/fsk-aluminum-1.jpg`, label: 'FSK/Alum Tape', type: 'image' },
            { url: `${IMG}/fsk-aluminum-2.jpg`, label: 'FSK/Alum Tape', type: 'image' },
        ],
        description: 'A fiberglass-reinforced (scrim) aluminum foil tape that adds extra tensile strength and tear resistance over standard foil tape. Ideal for sealing FSK-faced insulation seams and demanding HVAC applications that need a tougher, longer-lasting bond.',
        categorySlug: 'construction-materials',
        categoryName: 'Construction Materials',
        subcategorySlug: 'tapes',
        subcategoryName: 'Tapes',
    },
];

async function seed() {
    console.log('🌱 Seeding tape products...\n');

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
