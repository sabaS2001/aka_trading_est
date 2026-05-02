export type FeaturedProperty = {
  icon: string;
  label: string;
  value?: string;
};

export type Thumbnail = {
  url: string;
  label: string;
};

export type Product = {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;           // optional
  image: string;
  thumbnails?: Thumbnail[];   
  decors?: string[];         
  description: string;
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
  id: string;
  name: string;
  slug: string;
};