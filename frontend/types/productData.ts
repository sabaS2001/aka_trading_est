export type FeaturedProperty = {
  icon: string;
  label: string;
  value?: string;
};

export type Thumbnail = {
  url: string;
  label: string;
  type?: 'image' | 'video'; // ← was missing
};

export type Product = {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  image: string;
  thumbnails?: Thumbnail[];
  decors?: string[];
  description?: string;      // ← make optional since some products may not have it
  instructions?: string;
  applications?: string;
  featuredProperties?: FeaturedProperty[];
  categoryName: string;
  categorySlug: string;
  subcategoryName: string;
  subcategorySlug: string;
};

export type Subcategory = {
  id: string;
  name: string;
  slug: string;
  categorySlug: string;
  categoryName: string;
};

export type Category = {
  id: number; 
  name: string;
  slug: string;
  order: number;
};