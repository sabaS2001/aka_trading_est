import { Fragment, useEffect, useState } from "react";
import Navbar from "../../components/navbar/navbar";
import Footer from "../../components/footer/footer";
import ProductAccordion from "../../components/productsComponents/productAccordin";
import ProductGrid from "../../components/productsComponents/productGrid";
import ProductPagination from "../../components/productsComponents/productPagination";
import ProductDetailModal from "../../components/productsComponents/productDetailModal";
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
  const [loadError, setLoadError] = useState<boolean>(false);

  const [openCategory, setOpenCategory] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(
    null,
  );
  const [selectedProductSlug, setSelectedProductSlug] = useState<string | null>(null);

  // Fetch everything on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setLoadError(false);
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
        setLoadError(true);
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
      <Navbar transparent />
      <main className={styles.products_page}>
        <div className={styles.pageHeader}>
          <div className={styles.pageHeaderOverlay} />
          <div className="container">
            <h1>Our Products</h1>
            <p className={styles.pageHeaderLead}>
              Browse our full range of construction materials, wood industry
              supplies, and building cladding solutions.
            </p>
          </div>
        </div>

        <section className={`w-100 ${styles.products_section}`}>
          <div className="container-fluid">
            {loadError ? (
              <div className={styles.errorState}>
                <h5>We couldn't load the products catalog.</h5>
                <p>Please check your connection and try again.</p>
                <button
                  type="button"
                  className="btn-aka btn-aka-primary"
                  onClick={() => window.location.reload()}
                >
                  Retry
                </button>
              </div>
            ) : (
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

                  {currentProducts.length === 0 ? (
                    <div className={styles.emptyState}>
                      <h5>No products found</h5>
                      <p>Try a different category or check back soon.</p>
                    </div>
                  ) : (
                    <Fragment>
                      <ProductGrid products={currentProducts} onSelectProduct={setSelectedProductSlug} />
                      <ProductPagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={handlePageChange}
                      />
                    </Fragment>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />

      <ProductDetailModal
        productSlug={selectedProductSlug}
        onClose={() => setSelectedProductSlug(null)}
      />
    </Fragment>
  );
}

export default Products;
