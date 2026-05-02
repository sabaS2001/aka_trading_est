const {
    db
} = require('../config/firebase');



const products = [

    // ── MDF
    {
        slug: 'k001-white-craft-oak',
        title: 'K001 PW White Craft Oak',
        image: 'https://kronospan.com/public/thumbs/960x0/rendered-products/products/kronodesign/mf-boards/mf-mdf-K001_960x0_fit_478b24840a.jpg',
        thumbnails: [{
            url: 'https://kronospan.com/public/thumbs/600x0/rendered-textures/K001_PW_600x0_fit_478b24840a.jpg',
            label: 'PW(Pure Wood)'
        }, ],
        decors: [
            "https://kronospan.com/public/thumbs/600x0/interior-and-decor-combination-images/assambled_600x0_fit_478b24840a.jpg"
        ], // optional — array of image URLs
        description: 'White Craft Oak highlights the charm of natural wood. Its soft grey-white tones emphasize authenticity and bring a sense of warmth. Rich in character and natural imperfections, it serves as an excellent option for a wide range of horizontal and vertical design applications.',
        applications: 'Interior Frontals and Interior Tops.',
        categorySlug: 'wood-industry-suppliers',
        categoryName: 'Wood Industry Suppliers',
        subcategorySlug: 'mdf',
        subcategoryName: 'Medium-Density Fiberboards (MDF)',
        // In Firestore — store only the filename
        featuredProperties: [{
                icon: 'uv.png',
                label: 'UV Stability'
            },
            {
                icon: 'tool.png',
                label: 'Easy to Maintain'
            },
            {
                icon: 'stain.jpg',
                label: 'Stain Resistance'
            },
        ]
    },
    {
        slug: 'k002-grey-craft-oak',
        title: 'K002 PW Grey Craft Oak',
        image: 'https://kronospan.com/public/thumbs/960x0/rendered-products/products/kronodesign/mf-boards/mf-mdf-K002_960x0_fit_478b24840a.jpg',
        thumbnails: [{
                url: 'https://kronospan.com/public/thumbs/915x0/decors/kronodesign/K/K002_915x0_fit_478b24840a.jpg',
                label: 'K002 PW Grey Craft Oak'
            },
            {
                url: 'https://kronospan.com/public/thumbs/600x0/rendered-textures/K002_PW_600x0_fit_478b24840a.jpg',
                label: 'PW(Pure Wood)'
            },
        ],
        decors: [
            "https://kronospan.com/public/thumbs/600x0/interior-and-decor-combination-images/pioneer_600x0_fit_478b24840a.jpg"
        ], // optional — array of image URLs
        description: 'Grey Craft Oak is a bold, expressive wood design featuring a blend of beige and grey tones. Its authentic texture showcases visible cracks and knots, giving it rich character and natural imperfections. This makes it an ideal option for a wide range of horizontal and vertical uses—from furniture fronts to kitchen worktops and even splashbacks.',
        applications: 'Interior Frontals and Interior Tops.',
        categorySlug: 'wood-industry-suppliers',
        categoryName: 'Wood Industry Suppliers',
        subcategorySlug: 'mdf',
        subcategoryName: 'Medium-Density Fiberboards (MDF)',
        // In Firestore — store only the filename
        featuredProperties: [{
                icon: 'uv.png',
                label: 'UV Stability'
            },
            {
                icon: 'tool.png',
                label: 'Easy to Maintain'
            },
            {
                icon: 'stain.jpg',
                label: 'Stain Resistance'
            },
        ]
    },
 {
        slug: 'k003-gold-craft-oak',
        title: 'K003 PW Gold Craft Oak',
        image: 'https://kronospan.com/public/thumbs/960x0/rendered-products/products/kronodesign/mf-boards/mf-mdf-K003_960x0_fit_478b24840a.jpg',
        thumbnails: [{
                url: 'https://kronospan.com/public/thumbs/915x0/decors/kronodesign/K/K003_915x0_fit_478b24840a.jpg',
                label: 'K003 PW Gold Craft Oak'
            },
            {
                url: 'https://kronospan.com/public/thumbs/600x0/rendered-textures/K003_PW_600x0_fit_478b24840a.jpg',
                label: 'PW(Pure Wood)'
            },
        ],
        decors: [
            "https://kronospan.com/public/thumbs/600x0/interior-and-decor-combination-images/pioneer-close-up-1_600x0_fit_478b24840a.jpg"
        ], // optional — array of image URLs
        description: 'Gold Craft Oak is a warm, natural-looking oak design featuring a golden hue and striking dark knots. Rich in character and natural imperfections, it’s an excellent choice for a variety of horizontal and vertical applications—from furniture fronts to kitchen worktops and even splashbacks.',
        applications: 'Interior Frontals and Interior Tops.',
        categorySlug: 'wood-industry-suppliers',
        categoryName: 'Wood Industry Suppliers',
        subcategorySlug: 'mdf',
        subcategoryName: 'Medium-Density Fiberboards (MDF)',
        // In Firestore — store only the filename
        featuredProperties: [{
                icon: 'uv.png',
                label: 'UV Stability'
            },
            {
                icon: 'tool.png',
                label: 'Easy to Maintain'
            },
            {
                icon: 'stain.jpg',
                label: 'Stain Resistance'
            },
        ]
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