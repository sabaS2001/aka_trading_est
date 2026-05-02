// Handles ALL the category/subcategory finding logic
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { productData } from "../types/productData";
import type { Category, Subcategory, Product } from "../types/productData";

export function useProductFilter() {
  const { category, subcategory } = useParams();
  const navigate = useNavigate();

  // Finding functions
  const findCategory = (): Category => {
    if (category) {
      const found = productData.find(
        (c) => c.slug === category
      );
      if (found) return found;
    }
    return productData[0];
  };

  const findSubcategory = (cat: Category): Subcategory | null => {
    if (subcategory) {
      const found = cat.subcategories.find(
        (s) => s.slug === subcategory
      );
      if (found) return found;
    }
    return null;
  };

  const initialCategory = findCategory();
  const initialSubcategory = findSubcategory(initialCategory);

  // State
  const [openCategory, setOpenCategory] = useState<number | null>(initialCategory.id);
  const [selectedCategory, setSelectedCategory] = useState<Category>(initialCategory);
  const [selectedSubcategory, setSelectedSubcategory] = useState<Subcategory | null>(initialSubcategory);

  // Update when URL changes
  useEffect(() => {
    const cat = findCategory();
    const sub = findSubcategory(cat);
    setSelectedCategory(cat);
    setSelectedSubcategory(sub);
    setOpenCategory(cat.id);
  }, [category, subcategory]);

  // Get products based on selection
  const getProducts = (): Product[] => {
    if (selectedSubcategory) {
      return selectedSubcategory.products;
    }
    return selectedCategory.subcategories.flatMap((sub) => sub.products);
  };

  // Handlers
  const handleCategoryClick = (category: Category) => {
    if (openCategory === category.id) {
      setOpenCategory(null);
    } else {
      setOpenCategory(category.id);
      navigate(`/products/${category.slug}`);
    }
  };

  const handleSubcategoryClick = (category: Category, subcategory: Subcategory) => {
    navigate(`/products/${category.slug}/${subcategory.slug}`);
  };

  const handleShowAll = (category: Category) => {
    navigate(`/products/${category.slug}`);
  };

  // Display title
  const getDisplayTitle = () => {
    if (selectedSubcategory) {
      return `${selectedCategory.category} - ${selectedSubcategory.name}`;
    }
    return selectedCategory.category;
  };

  return {
    openCategory,
    selectedCategory,
    selectedSubcategory,
    getProducts,
    getDisplayTitle,
    handleCategoryClick,
    handleSubcategoryClick,
    handleShowAll,
  };
}