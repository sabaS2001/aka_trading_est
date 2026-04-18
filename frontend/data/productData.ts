export type PDF = {
  name: string;
  file: string;
};

export type FeaturedProperty = {
  icon: string;
  label: string;
  value: string;
};

export type ExtraImage = {
  id: number;
  image: string;
  alt: string;
};

export type RelatedProduct = {
  id: number;
  title: string;
  image: string;
  slug: string;
  categorySlug: string;
  subcategorySlug: string;
};

export type Product = {
  id: number;
  title: string;
  slug: string;
  image: string;
  description: string;
  instructions: string;
  applications: string;
  pdfs: PDF[];
  featuredProperties?: FeaturedProperty[];
  relatedProducts?: RelatedProduct[];
  extraImages?: ExtraImage[];
};

export type Subcategory = {
  id: number;
  name: string;
  slug: string;
  products: Product[];
};

export type Category = {
  id: number;
  category: string;
  slug: string;
  subcategories: Subcategory[];
};

// Product data
const productData: Category[] = [
  {
    id: 1,
    category: "Construction Materials",
    slug: "construction-materials",
    subcategories: [
      {
        id: 1.1,
        name: "HPL Cladding",
        slug: "hpl-cladding",
        products: [
          {
            id: 1.11,
            title: "HPL Cladding 1",
            slug: "hpl-cladding-1",
            image: "../assets/images/products/test.jpg",
            description:
              "High Pressure Laminate (HPL) cladding is a durable and versatile exterior cladding solution. It offers excellent resistance to weathering, UV radiation, and impact, making it ideal for both residential and commercial buildings.",
            instructions:
              "1. Ensure the surface is clean and dry before installation. 2. Use appropriate fixings for the substrate. 3. Maintain a minimum gap of 8mm between panels. 4. Apply sealant to all cut edges. 5. Follow manufacturer guidelines for expansion gaps.",
            applications:
              "Suitable for exterior wall cladding, facade systems, balcony panels, and architectural features. Ideal for both new construction and renovation projects.",
            pdfs: [
              { name: "Technical Data Sheet", file: "../assets/pdfs/hpl-technical.pdf" },
              { name: "Installation Guide", file: "../assets/pdfs/hpl-installation.pdf" },
              { name: "Warranty Certificate", file: "../assets/pdfs/hpl-warranty.pdf" },
            ],
            featuredProperties: [
              { icon: "🌧️", label: "Weather Resistance", value: "Excellent" },
              { icon: "☀️", label: "UV Resistance", value: "High" },
              { icon: "🔥", label: "Fire Rating", value: "Class B" },
              { icon: "📏", label: "Thickness", value: "6mm - 12mm" },
            ],
            relatedProducts: [
              {
                id: 1.12,
                title: "HPL Cladding 2",
                image: "../assets/images/products/test.jpg",
                slug: "hpl-cladding-2",
                categorySlug: "cladding",
                subcategorySlug: "hpl-cladding",
              },
              {
                id: 1.13,
                title: "HPL Cladding 3",
                image: "../assets/images/products/test.jpg",
                slug: "hpl-cladding-3",
                categorySlug: "cladding",
                subcategorySlug: "hpl-cladding",
              },
            ],
            extraImages: [
              { id: 1, image: "../assets/images/products/test.jpg", alt: "HPL Cladding Detail 1" },
              { id: 2, image: "../assets/images/products/test.jpg", alt: "HPL Cladding Detail 2" },
              { id: 3, image: "../assets/images/products/test.jpg", alt: "HPL Cladding Detail 3" },
            ],
          },
          {
            id: 1.12,
            title: "HPL Cladding 2",
            slug: "hpl-cladding-2",
            image: "../assets/images/products/test.jpg",
            description: "Premium HPL cladding solution with enhanced durability.",
            instructions: "Follow standard HPL installation procedures.",
            applications: "Exterior wall cladding and facade systems.",
            pdfs: [
              { name: "Technical Data Sheet", file: "../assets/pdfs/hpl2-technical.pdf" },
              { name: "Installation Guide", file: "../assets/pdfs/hpl2-installation.pdf" },
              { name: "Warranty Certificate", file: "../assets/pdfs/hpl2-warranty.pdf" },
            ],
          },
        ],
      },
      {
        id: 1.2,
        name: "Aluminum Cladding",
        slug: "aluminum-cladding",
        products: [
          {
            id: 1.21,
            title: "Aluminum Cladding 1",
            slug: "aluminum-cladding-1",
            image: "../assets/images/products/test.jpg",
            description: "High quality aluminum cladding for modern buildings.",
            instructions: "Follow aluminum installation guidelines.",
            applications: "Exterior facades and architectural features.",
            pdfs: [
              { name: "Technical Data Sheet", file: "../assets/pdfs/aluminum-technical.pdf" },
              { name: "Installation Guide", file: "../assets/pdfs/aluminum-installation.pdf" },
              { name: "Warranty Certificate", file: "../assets/pdfs/aluminum-warranty.pdf" },
            ],
          },
          // Add more products...
        ],
      },
    ],
  },
  {
    id: 2,
    category: "Wood Industry Suppliers",
    slug: "wood-industry-suppliers",
    subcategories: [
      {
        id: 2.1,
        name: "Structural Silicone",
        slug: "structural-silicone",
        products: [
          {
            id: 2.11,
            title: "Structural Silicone 1",
            slug: "structural-silicone-1",
            image: "../assets/images/products/test.jpg",
            description: "High performance structural silicone sealant.",
            instructions: "Clean surfaces thoroughly before application.",
            applications: "Structural glazing and curtain wall systems.",
            pdfs: [
              { name: "Technical Data Sheet", file: "../assets/pdfs/silicone-technical.pdf" },
              { name: "Installation Guide", file: "../assets/pdfs/silicone-installation.pdf" },
              { name: "Warranty Certificate", file: "../assets/pdfs/silicone-warranty.pdf" },
            ],
          },
          {
            id: 2.12,
            title: "Structural Silicone 2",
            slug: "structural-silicone-2",
            image: "../assets/images/products/test.jpg",
            description: "High performance structural silicone sealant.",
            instructions: "Clean surfaces thoroughly before application.",
            applications: "Structural glazing and curtain wall systems.",
            pdfs: [
              { name: "Technical Data Sheet", file: "../assets/pdfs/silicone-technical.pdf" },
              { name: "Installation Guide", file: "../assets/pdfs/silicone-installation.pdf" },
              { name: "Warranty Certificate", file: "../assets/pdfs/silicone-warranty.pdf" },
            ],
          },
          {
            id: 2.13,
            title: "Structural Silicone 3",
            slug: "structural-silicone-3",
            image: "../assets/images/products/test.jpg",
            description: "High performance structural silicone sealant.",
            instructions: "Clean surfaces thoroughly before application.",
            applications: "Structural glazing and curtain wall systems.",
            pdfs: [
              { name: "Technical Data Sheet", file: "../assets/pdfs/silicone-technical.pdf" },
              { name: "Installation Guide", file: "../assets/pdfs/silicone-installation.pdf" },
              { name: "Warranty Certificate", file: "../assets/pdfs/silicone-warranty.pdf" },
            ],
          },
          {
            id: 2.14,
            title: "Structural Silicone 4",
            slug: "structural-silicone-4",
            image: "../assets/images/products/test.jpg",
            description: "High performance structural silicone sealant.",
            instructions: "Clean surfaces thoroughly before application.",
            applications: "Structural glazing and curtain wall systems.",
            pdfs: [
              { name: "Technical Data Sheet", file: "../assets/pdfs/silicone-technical.pdf" },
              { name: "Installation Guide", file: "../assets/pdfs/silicone-installation.pdf" },
              { name: "Warranty Certificate", file: "../assets/pdfs/silicone-warranty.pdf" },
            ],
          },
          {
            id: 2.15,
            title: "Structural Silicone 5",
            slug: "structural-silicone-5",
            image: "../assets/images/products/test.jpg",
            description: "High performance structural silicone sealant.",
            instructions: "Clean surfaces thoroughly before application.",
            applications: "Structural glazing and curtain wall systems.",
            pdfs: [
              { name: "Technical Data Sheet", file: "../assets/pdfs/silicone-technical.pdf" },
              { name: "Installation Guide", file: "../assets/pdfs/silicone-installation.pdf" },
              { name: "Warranty Certificate", file: "../assets/pdfs/silicone-warranty.pdf" },
            ],
          },
          {
            id: 2.16,
            title: "Structural Silicone 6",
            slug: "structural-silicone-6",
            image: "../assets/images/products/test.jpg",
            description: "High performance structural silicone sealant.",
            instructions: "Clean surfaces thoroughly before application.",
            applications: "Structural glazing and curtain wall systems.",
            pdfs: [
              { name: "Technical Data Sheet", file: "../assets/pdfs/silicone-technical.pdf" },
              { name: "Installation Guide", file: "../assets/pdfs/silicone-installation.pdf" },
              { name: "Warranty Certificate", file: "../assets/pdfs/silicone-warranty.pdf" },
            ],
          },
          // Add more products...
        ],
      },
    ],
  },
  {
    id: 3,
    category: "Building Cladding Materials",
    slug: "building-cladding-materials",
    subcategories: [
      {
        id: 3.1,
        name: "Hardwood",
        slug: "hardwood",
        products: [
          {
            id: 3.11,
            title: "Hardwood 1",
            slug: "hardwood-1",
            image: "../assets/images/products/test.jpg",
            description: "Premium hardwood for interior and exterior use.",
            instructions: "Store in dry conditions before installation.",
            applications: "Flooring, wall paneling, and furniture.",
            pdfs: [
              { name: "Technical Data Sheet", file: "../assets/pdfs/hardwood-technical.pdf" },
              { name: "Installation Guide", file: "../assets/pdfs/hardwood-installation.pdf" },
              { name: "Warranty Certificate", file: "../assets/pdfs/hardwood-warranty.pdf" },
            ],
          },
          // Add more products...
        ],
      },
    ],
  },
];

export { productData };