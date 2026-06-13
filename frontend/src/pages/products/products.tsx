import { Fragment, useEffect, useState } from "react";
import NavBarDark from "../../components/navbarDark/navbarDark";
import Footer from "../../components/footer/footer";
import ProductAccordion from "../../components/productsComponents/productAccordin";
import ProductGrid from "../../components/productsComponents/productGrid";
import ProductPagination from "../../components/productsComponents/productPagination";
import { usePagination } from "../../../hooks/usePagination";
import {
  getAllCategories,
  getAllSubcategories,
  getAllProducts,
  getProductsBySubcategory,
} from "../../services/productService";
import type {
  Category,
  Subcategory,
  Product,
} from "../../../types/productData";
import styles from "./products.module.scss";
import useScrollAnimation from "../../../hooks/useScrollAnimation";
import Loader from "../../components/loader/loader";

function Products() {
  useEffect(() => {
    document.title = "Products";
  }, []);
  useScrollAnimation();

  const [categories, setCategories] = useState<Category[]>([]);
  const [subcategories, setSubcategories] = useState<Subcategory[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const [openCategory, setOpenCategory] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(
    null,
  );

  // Fetch everything on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [cats, subs, prods] = await Promise.all([
          getAllCategories(),
          getAllSubcategories(),
          getAllProducts(),
        ]);
        setCategories(cats);
        setSubcategories(subs);
        setAllProducts(prods);
        setFilteredProducts(prods);
      } catch (err) {
        console.error("Failed to load products page:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleCategoryClick = (categorySlug: string) => {
    setOpenCategory((prev) => (prev === categorySlug ? null : categorySlug));
    setSelectedCategory(categorySlug);
    setSelectedSubcategory(null);
    const filtered = allProducts.filter((p) => p.categorySlug === categorySlug);
    setFilteredProducts(filtered);
  };

  const handleSubcategoryClick = async (subcategorySlug: string) => {
    setSelectedSubcategory(subcategorySlug);
    try {
      const products = await getProductsBySubcategory(subcategorySlug);
      setFilteredProducts(products);
    } catch (err) {
      console.error("Failed to fetch subcategory products:", err);
    }
  };

  const handleShowAll = () => {
    setSelectedCategory(null);
    setSelectedSubcategory(null);
    setOpenCategory(null);
    setFilteredProducts(allProducts);
  };

  const getDisplayTitle = () => {
    if (selectedSubcategory) {
      return (
        subcategories.find((s) => s.slug === selectedSubcategory)?.name ??
        "Products"
      );
    }
    if (selectedCategory) {
      return (
        categories.find((c) => c.slug === selectedCategory)?.name ?? "Products"
      );
    }
    return "All Products";
  };

  const { currentPage, totalPages, currentProducts, handlePageChange } =
    usePagination(filteredProducts);

  if (loading) return <Loader />;

  return (
    <Fragment>
      <NavBarDark />
      <main className={styles.products_page}>
        <section className={`w-100 ${styles.products_section}`}>
          <div className="container-fluid">
            <div className={`row ${styles.products_row}`}>
              {/* Sidebar */}
              <ProductAccordion
                categories={categories}
                subcategories={subcategories}
                openCategory={openCategory}
                selectedCategory={selectedCategory}
                selectedSubcategory={selectedSubcategory}
                onCategoryClick={handleCategoryClick}
                onSubcategoryClick={handleSubcategoryClick}
                onShowAll={handleShowAll}
              />

              {/* Products */}
              <div className={`col-12 col-lg-9 ${styles.products_column}`}>
                <h2 className={styles.category_title}>{getDisplayTitle()}</h2>

                <ProductGrid products={currentProducts} />

                <ProductPagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </Fragment>
  );
}

export default Products;
