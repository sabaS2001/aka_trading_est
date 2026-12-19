// Seeds the Firestore "content" collection with the site's current
// hardcoded hero/intro copy, so the admin's Site Content page starts out
// showing real text instead of empty fields. Each key matches what the
// public frontend's contentService.ts requests for that section.
const { db } = require('../config/firebase');

const sections = {
  'home-hero': {
    label: 'Home Page — Top Banner',
    title: 'Engineering Vision, Building Reality',
    subtitle:
      'AKA Trading Est. delivers construction materials, wood industry supplies, and building cladding solutions to contractors, architects, and developers across the Middle East.',
    body: '',
    image: '',
  },
  'home-about': {
    label: 'Home Page — "About Us" Text',
    title: 'AKA Trading Est.',
    subtitle: '',
    body:
      'AKA is a leading provider of innovative construction and building materials, established in 1988 in Amman, Jordan. With over two decades of experience, the company specializes in introducing cutting-edge technologies to the Middle East market, focusing on construction materials, wood industry supplies, and building cladding solutions.\n\nAKA serves a diverse clientele, including contractors, architects, developers, and homeowners, delivering high-quality products that enhance durability, sustainability, and aesthetic appeal in construction projects.',
    image: '/assets/images/others/akaBuilding.jpg',
  },
  'about-hero': {
    label: 'About Page — Top Banner',
    title: 'About Us',
    subtitle: 'Discover our mission, values, and the story that drives our commitment to excellence.',
    body: '',
    image: '',
  },
  'about-values': {
    label: 'About Page — "Our Values" Text',
    title: 'AKA Trading Est: A Legacy of Excellence Since 1988',
    subtitle: '',
    body:
      'At AKA Trading, our rich heritage of experience since 1988 fosters a unique environment for highly qualified professionals. We empower them to deliver high-value products sourced from internationally recognized manufacturers worldwide. Our commitment extends to bonus services, including expert technical support and tailored solutions to your challenges. This creates a distinctive customer experience for our loyal clients, who trust AKA Trading as their reliable vendor for industry inputs and problem-solving.',
    image: '/assets/images/others/akaBuilding.jpg',
  },
  'home-service-1': {
    label: 'Home Page — Service Box 1',
    title: 'Construction Materials',
    subtitle: '',
    body: 'Sealants, adhesives, and building chemicals from leading global manufacturers.',
    image: '/assets/images/Items/construction/sealents/sealants.jpg',
  },
  'home-service-2': {
    label: 'Home Page — Service Box 2',
    title: 'Wood Industry Supplies',
    subtitle: '',
    body: 'High-grade boards, laminates, and edgebanding for furniture and joinery.',
    image: '/assets/images/others/woodDecorSwatches.webp',
  },
  'home-service-3': {
    label: 'Home Page — Service Box 3',
    title: 'Building Cladding Materials',
    subtitle: '',
    body: 'Weather-resistant HPL cladding systems backed by a 10-year warranty.',
    image: '/assets/images/products/test.jpg',
  },
  'products-hero': {
    label: 'Products Page — Top Banner',
    title: 'Our Products',
    subtitle:
      'Browse our full range of construction materials, wood industry supplies, and building cladding solutions.',
    body: '',
    image: '',
  },
  'news-hero': {
    label: 'News Page — Top Banner',
    title: 'News',
    subtitle:
      'Stay updated with the latest company news, milestones, and achievements that highlight our journey of growth and success.',
    body: '',
    image: '',
  },
  'references-hero': {
    label: 'References Page — Top Banner',
    title: 'References',
    subtitle: 'Discover our portfolio of projects, showcasing our commitment to excellence and innovation in every build.',
    body: '',
    image: '',
  },
  'contact-hero': {
    label: 'Contact Page — Top Banner',
    title: 'Get In Touch With Us!',
    subtitle: "Have a question? Don't hesitate to contact us — we're always happy to help!",
    body: '',
    image: '',
  },
  'careers-hero': {
    label: 'Careers Page — Top Banner',
    title: 'Careers',
    subtitle:
      "Interested in becoming part of the AKA Trading Est. team? We're always looking for talented people to help us build what's next.",
    body: '',
    image: '',
  },
};

async function seed() {
  console.log('Seeding site content...\n');
  for (const [key, data] of Object.entries(sections)) {
    await db.collection('content').doc(key).set(data, { merge: true });
    console.log(`  set: ${key}`);
  }
  console.log('\nDone.');
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
