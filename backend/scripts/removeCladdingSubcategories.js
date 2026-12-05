const { db } = require('../config/firebase');

async function run() {
    console.log('🗑️  Removing Exterior Cladding and Work Tops subcategories...\n');

    await db.collection('subcategories').doc('exterior-cladding').delete();
    console.log('  ✅ deleted subcategory: exterior-cladding');

    await db.collection('subcategories').doc('work-tops').delete();
    console.log('  ✅ deleted subcategory: work-tops');

    console.log('\n🧹 Clearing subcategory references on the 13 cladding swatch products...');
    for (let i = 1; i <= 13; i++) {
        const slug = `cladding-swatch-${i}`;
        await db.collection('products').doc(slug).update({
            subcategorySlug: null,
            subcategoryName: null,
        });
        console.log(`  ✅ ${slug}`);
    }

    console.log('\n✨ Done!');
    process.exit(0);
}

run().catch((err) => {
    console.error('❌ Failed:', err);
    process.exit(1);
});
