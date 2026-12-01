const {
    db
} = require('../config/firebase');



const products = [

    // ── Sealants ────────────────────────────────────────────────
    {
        slug: 'fix-all-high-tack',
        title: 'Fix All High Tack',
        image: "https://www.soudal.co.uk/sites/default/files/styles/product_image_700x525/public/soudal_api/image/900022873/131020-Fix-ALL-High-Tack.jpg.webp?itok=MO410DM0",
        thumbnails: [{
            url: "https://www.soudal.co.uk/sites/default/files/styles/product_image_700x525/public/soudal_api/image/900022873/131020-Fix-ALL-High-Tack.jpg.webp?itok=MO410DM0",
            label: 'Fix All High Tack',
            type: 'image'
        }, ],
        description: 'Fix ALL High Tack is a high-performance hybrid polymer sealant and adhesive based on SMX® Polymer Technology. It is designed to provide exceptional initial grab and very high final bond strength, making it suitable for demanding bonding and sealing applications. The product adheres to almost all construction materials and surfaces, including porous and non-porous substrates, even when they are wet or humid. It remains permanently flexible after curing and is resistant to mould growth due to the incorporation of XS1 fungicide. Additionally, it is virtually odourless, paintable, suitable for both interior and exterior use, and offers primerless adhesion in most applications.',
        applications: 'Fix ALL High Tack is used for a wide range of bonding, sealing, and filling applications where high initial tack and strong final bond strength are essential. It is ideal for heavy-duty bonding and sealing in all weather conditions on most building materials, including natural stone such as marble and limestone. Common applications include installing skirting boards, decorative mouldings, and other architectural elements, as well as sanitary sealing and bonding in kitchens and bathrooms. Its ability to bond to damp surfaces and maintain flexibility makes it suitable for both indoor and outdoor construction and maintenance projects.',
        categorySlug: 'construction-materials',
        categoryName: 'Construction Materials',
        subcategorySlug: 'adhesive',
        subcategoryName: 'Adhesive',
    },
    {
        slug: 'fix-all-crystal',
        title: 'Fix ALL Crystal',
        image: "https://www.soudal.co.uk/sites/default/files/styles/product_image_700x525/public/soudal_api/image/900022658/118779-Fix-ALL-Crystal.jpg.webp?itok=QWvGiMcn",
        thumbnails: [{
            url: "https://www.soudal.co.uk/sites/default/files/styles/product_image_700x525/public/soudal_api/image/900022658/118779-Fix-ALL-Crystal.jpg.webp?itok=QWvGiMcn",
            label: 'Fix ALL Crystal',
            type: 'image'
        }, ],
        description: 'Fix ALL Crystal is a 100% crystal-clear hybrid polymer sealant, adhesive, and filler based on SMX® Hybrid Polymer technology. It is designed for both interior and exterior applications, providing excellent adhesion to most construction materials without the need for a primer, even on wet and damp surfaces. The product remains highly flexible after curing, is virtually odourless, food-safe, and resistant to mould growth due to the inclusion of XS1 fungicide. Its transparent finish makes it particularly suitable for applications where the appearance of the final bond or seal is important.',
        applications: 'Fix ALL Crystal is suitable for a wide range of bonding, sealing, and filling applications where a transparent finish is required. It is commonly used for heavy-duty bonding and sealing on most construction materials in both indoor and outdoor environments, even under adverse weather conditions. The product is also ideal for sanitary sealing and bonding in kitchens, bathrooms, and showers, where its mould resistance, flexibility, and waterproof properties provide a durable and aesthetically pleasing seal.',
        categorySlug: 'construction-materials',
        categoryName: 'Construction Materials',
        subcategorySlug: 'adhesive',
        subcategoryName: 'Adhesive',
    },
    {
        slug: 'fix-all-x-treme-power',
        title: 'Fix ALL X-treme Power',
        image: "https://www.soudal.co.uk/sites/default/files/styles/product_image_700x525/public/soudal_api/image/900023335/127479-Fix-ALL-X-treme-Power.jpg.webp?itok=XlY9kj0Y",
        thumbnails: [{
            url: "https://www.soudal.co.uk/sites/default/files/styles/product_image_700x525/public/soudal_api/image/900023335/127479-Fix-ALL-X-treme-Power.jpg.webp?itok=XlY9kj0Y",
            label: 'Fix ALL X-treme Power',
            type: 'image'
        }, ],
        description: 'Fix ALL X-treme Power is an extreme-duty hybrid polymer bonding adhesive based on SMX® Polymer Technology. It is engineered to provide exceptional initial grab and very high final bond strength, making it suitable for demanding structural bonding applications. The adhesive offers primerless adhesion to most common construction materials, including porous and non-porous substrates, as well as wet and damp surfaces. It is virtually odourless, weatherproof, waterproof, and suitable for both interior and exterior use, ensuring durable performance under a wide range of environmental conditions.',
        applications: 'Fix ALL X-treme Power is designed for heavy-duty bonding applications where both immediate holding power and long-term bond strength are critical. It is suitable for bonding a wide range of construction materials, including natural stone and other porous and non-porous substrates, in all weather conditions. The product is particularly useful for applications that require immediate support without additional mechanical fixing, making it ideal for installing panels, cladding, trims, and other building components in construction and renovation projects.',
        categorySlug: 'construction-materials',
        categoryName: 'Construction Materials',
        subcategorySlug: 'adhesive',
        subcategoryName: 'Adhesive',
    },
    {
        slug: 'fix-all-turbo',
        title: 'Fix ALL Turbo',
        image: "https://www.soudal.co.uk/sites/default/files/styles/product_image_700x525/public/soudal_api/image/900022725/122236-Fix-ALL-Turbo.jpg.webp?itok=ciYVVGMS",
        thumbnails: [{
            url: "https://www.soudal.co.uk/sites/default/files/styles/product_image_700x525/public/soudal_api/image/900022725/122236-Fix-ALL-Turbo.jpg.webp?itok=ciYVVGMS",
            label: 'Fix ALL Turbo',
            type: 'image'
        }, ],
        description: 'Fix ALL Turbo is a high-performance hybrid polymer sealant and adhesive based on SMX® Polymer Technology, designed for applications requiring rapid curing and high bond strength. It develops significant adhesive strength within 20 minutes and achieves its final bond strength in approximately 3 hours. The adhesive provides excellent primerless adhesion to most construction materials, including porous and non-porous substrates, even on wet or humid surfaces. It remains permanently flexible after curing, is virtually odourless, weather- and UV-resistant, and is suitable for both interior and exterior applications.',
        applications: 'Fix ALL Turbo is ideal for bonding applications where rapid strength development is essential. It is suitable for heavy-duty bonding of a wide range of construction materials, including natural stone and other porous and non-porous substrates, in both indoor and outdoor environments. The product is commonly used for installing decorative mouldings, panels, trims, and other building components where fast curing, durable adhesion, and flexibility are required, making it well suited for construction, renovation, and maintenance projects.',
        categorySlug: 'construction-materials',
        categoryName: 'Construction Materials',
        subcategorySlug: 'adhesive',
        subcategoryName: 'Adhesive',
    },
    {
        slug: 'fix-all-high-tack-invisible',
        title: 'Fix ALL High Tack Invisible',
        image: "https://www.soudal.co.uk/sites/default/files/styles/product_image_700x525/public/soudal_api/image/900022766/131209-Fix-ALL-High-Tack-Invisible.jpg.webp?itok=s_xgcXMU",
        thumbnails: [{
            url: "https://www.soudal.co.uk/sites/default/files/styles/product_image_700x525/public/soudal_api/image/900022766/131209-Fix-ALL-High-Tack-Invisible.jpg.webp?itok=s_xgcXMU",
            label: 'Fix ALL High Tack Invisible',
            type: 'image'
        }, ],
        description: 'Fix ALL High Tack Invisible is a high-performance hybrid polymer sealant and adhesive based on SMX® Polymer Technology. It is formulated to provide exceptional initial tack and high final bond strength while maintaining a crystal-clear finish. The adhesive offers primerless adhesion to almost all construction materials, including porous and non-porous substrates, even on wet or humid surfaces. It remains permanently flexible after curing, is virtually odourless, and is suitable for both interior and exterior applications in all weather conditions.',
        applications: 'Fix ALL High Tack Invisible is designed for bonding applications where both a high initial grab and an invisible final bond are required. It is suitable for heavy-duty bonding on a wide variety of construction materials, including porous natural stones such as marble and limestone. Typical applications include installing skirting boards, decorative mouldings, trims, and other architectural elements, as well as sanitary sealing and bonding in kitchens, bathrooms, and other areas where a strong, transparent, and durable bond is essential.',
        categorySlug: 'construction-materials',
        categoryName: 'Construction Materials',
        subcategorySlug: 'adhesive',
        subcategoryName: 'Adhesive',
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