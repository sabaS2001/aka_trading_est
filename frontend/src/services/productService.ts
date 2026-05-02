import type { Product, Category, Subcategory } from "../../types/productData"; // ✅ fixed path + added missing types

const API_URL = import.meta.env.VITE_API_URL;

// ── Categories
export async function getAllCategories(): Promise<Category[]> {
  const res = await fetch(`${API_URL}/api/categories`);
  if (!res.ok) throw new Error("Failed to fetch categories");
  return res.json();
}

// ── Subcategories
export async function getAllSubcategories(): Promise<Subcategory[]> {
  const res = await fetch(`${API_URL}/api/subcategories`);
  if (!res.ok) throw new Error("Failed to fetch subcategories");
  return res.json();
}

export async function getSubcategoriesByCategory(categorySlug: string): Promise<Subcategory[]> {
  const res = await fetch(`${API_URL}/api/subcategories?categorySlug=${categorySlug}`);
  if (!res.ok) throw new Error("Failed to fetch subcategories");
  return res.json();
}

// ── Products
export async function getAllProducts(): Promise<Product[]> {
  const res = await fetch(`${API_URL}/api/products`);
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

export async function getProductsBySubcategory(subcategorySlug: string): Promise<Product[]> {
  const res = await fetch(`${API_URL}/api/products?subcategorySlug=${subcategorySlug}`);
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

export async function getProductBySlug(slug: string): Promise<Product> {
  const res = await fetch(`${API_URL}/api/products/${slug}`);
  if (!res.ok) throw new Error("Product not found");
  return res.json();
}