const { db } = require('../config/firebase');

const IMG = '/assets/images/Items/construction/foams_new';

const products = [
    {
        slug: 'soudafoam-click-gun',
        title: 'Soudal Foam Click & Gun',
        image: `${IMG}/click-gun-1.jpg`,
        thumbnails: [
            { url: `${IMG}/click-gun-1.jpg`, label: 'Soudafoam Gun', type: 'image' },
            { url: `${IMG}/click-gun-2-kit.jpg`, label: 'With Gun & Foam Cleaner', type: 'image' },
        ],
        description: 'A gun-applied polyurethane foam designed for precise, controlled dispensing through a professional foam gun. It delivers consistent fill, strong adhesion, and excellent thermal and acoustic insulation for demanding installation work.',
        categorySlug: 'construction-materials',
        categoryName: 'Construction Materials',
        subcategorySlug: 'foams',
        subcategoryName: 'Foams',
    },
    {
        slug: 'soudafoam-click-fix',
        title: 'Soudal Foam Click & Fix',
        image: `${IMG}/click-fix-1.jpg`,
        thumbnails: [
            { url: `${IMG}/click-fix-1.jpg`, label: 'Soudafoam Click & Fix', type: 'image' },
        ],
        description: 'A gun foam built around a patented click-on applicator system, letting the canister snap directly onto the gun without threading or mess. It combines the convenience of quick-change canisters with the strength and yield of a professional-grade PU foam.',
        categorySlug: 'construction-materials',
        categoryName: 'Construction Materials',
        subcategorySlug: 'foams',
        subcategoryName: 'Foams',
    },
    {
        slug: 'soudal-fill-fix-foam',
        title: 'Soudal Fill & Fix Foam',
        image: `${IMG}/fill-fix-1.jpg`,
        thumbnails: [
            { url: `${IMG}/fill-fix-1.jpg`, label: 'Fill & Fix Foam B3', type: 'image' },
        ],
        description: 'A high-yield, straw-applied PU foam made for filling gaps and voids around pipes, vents, and wall penetrations. Its professional-grade formula expands to seal and insulate even hard-to-reach openings with minimal waste.',
        categorySlug: 'construction-materials',
        categoryName: 'Construction Materials',
        subcategorySlug: 'foams',
        subcategoryName: 'Foams',
    },
    {
        slug: 'soudafoam-1k',
        title: 'Soudal Foam 1K',
        image: `${IMG}/foam-1k-1.jpg`,
        thumbnails: [
            { url: `${IMG}/foam-1k-1.jpg`, label: 'Soudafoam 1K', type: 'image' },
        ],
        description: 'A single-component, straw-applied polyurethane foam suited for general montage and insulation work without the need for a foam gun. It cures to a durable, closed-cell structure that bonds to most common building materials.',
        categorySlug: 'construction-materials',
        categoryName: 'Construction Materials',
        subcategorySlug: 'foams',
        subcategoryName: 'Foams',
    },
    {
        slug: 'soudal-gap-filling-expanding-foam',
        title: 'Soudal Gap Filling Expanding Foam',
        image: `${IMG}/gap-filling-1.jpg`,
        thumbnails: [
            { url: `${IMG}/gap-filling-1.jpg`, label: 'Gap Filling Expanding Foam', type: 'image' },
        ],
        description: 'An easy-to-use, reusable expanding foam with accurate trigger control for filling gaps around windows, doors, and service penetrations. Its built-in applicator head keeps application clean and precise without a separate gun.',
        categorySlug: 'construction-materials',
        categoryName: 'Construction Materials',
        subcategorySlug: 'foams',
        subcategoryName: 'Foams',
    },
];

async function seed() {
    console.log('🌱 Seeding foam products...\n');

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
