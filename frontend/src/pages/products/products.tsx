import { Fragment, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../../components/navbar/navbar";
import Footer from "../../components/footer/footer";
import Seo from "../../components/seo/seo";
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
import { getContentSection, type ContentSection } from "../../services/contentService";

function Products() {
  const { categorySlug: urlCategorySlug, subcategorySlug: urlSubcategorySlug } =
    useParams<{ categorySlug?: string; subcategorySlug?: string }>();

  useScrollAnimation();

  const [categories, setCategories] = useState<Category[]>([]);
  const [subcategories, setSubcategories] = useState<Subcategory[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<boolean>(false);

  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(
    null,
  );
  const [selectedProductSlug, setSelectedProductSlug] = useState<string | null>(null);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

  // Hero text is editable in the admin's Site Content page; falls back to
  // the copy below if that section isn't set yet.
  const [heroContent, setHeroContent] = useState<ContentSection | null>(null);
  useEffect(() => {
    getContentSection("products-hero").then(setHeroContent);
  }, []);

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

  // Apply the category/subcategory from the URL (e.g. a "View More" link
  // from Home or About pointing at /products/:categorySlug) once the full
  // product list has loaded, and again whenever the route params change.
  useEffect(() => {
    if (allProducts.length === 0) return;

    if (urlSubcategorySlug) {
      setSelectedCategory(urlCategorySlug ?? null);
      setSelectedSubcategory(urlSubcategorySlug);
      getProductsBySubcategory(urlSubcategorySlug)
        .then(setFilteredProducts)
        .catch((err) => console.error("Failed to fetch subcategory products:", err));
    } else if (urlCategorySlug) {
      setSelectedCategory(urlCategorySlug);
      setSelectedSubcategory(null);
      setFilteredProducts(allProducts.filter((p) => p.categorySlug === urlCategorySlug));
    } else {
      setSelectedCategory(null);
      setSelectedSubcategory(null);
      setFilteredProducts(allProducts);
    }
  }, [urlCategorySlug, urlSubcategorySlug, allProducts]);

  const handleCategoryClick = (categorySlug: string) => {
    setSelectedCategory(categorySlug);
    setSelectedSubcategory(null);
    const filtered = allProducts.filter((p) => p.categorySlug === categorySlug);
    setFilteredProducts(filtered);
    setIsFilterDrawerOpen(false);
  };

  const handleSubcategoryClick = async (subcategorySlug: string) => {
    setSelectedSubcategory(subcategorySlug);
    setIsFilterDrawerOpen(false);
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
    setFilteredProducts(allProducts);
    setIsFilterDrawerOpen(false);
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

  const displayTitle = getDisplayTitle();

  return (
    <Fragment>
      <Seo
        title={displayTitle === "All Products" ? "Products" : displayTitle}
        description={
          urlCategorySlug
            ? `Browse AKA Trading Est.'s ${displayTitle} range in Amman, Jordan.`
            : "Browse AKA Trading Est.'s full range of construction materials, wood industry supplies, and building cladding solutions."
        }
        path={urlCategorySlug ? `/products/${urlCategorySlug}` : "/products"}
      />
      <Navbar transparent />
      {/* data-prerender-ready: lets the build-time prerender script know the
          fetch/render cycle has settled (product grid or error state), since
          it can't wait on a CSS-module-hashed class name. */}
      <main className={styles.products_page} data-prerender-ready="true">
        <div className={styles.pageHeader}>
          <div className={styles.pageHeaderOverlay} />
          <div className="container">
            <h1>{heroContent?.title || "Our Products"}</h1>
            <p className={styles.pageHeaderLead}>
              {heroContent?.subtitle ||
                "Browse our full range of construction materials, wood industry supplies, and building cladding solutions."}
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
                  selectedCategory={selectedCategory}
                  selectedSubcategory={selectedSubcategory}
                  onCategoryClick={handleCategoryClick}
                  onSubcategoryClick={handleSubcategoryClick}
                  onShowAll={handleShowAll}
                  isDrawerOpen={isFilterDrawerOpen}
                  onCloseDrawer={() => setIsFilterDrawerOpen(false)}
                />

                {/* Products */}
                <div className={`col-12 col-lg-9 ${styles.products_column}`}>
                  <div className={styles.productsColumnHeader}>
                    <h2 className={styles.category_title}>{getDisplayTitle()}</h2>
                    <button
                      type="button"
                      className={styles.filterTriggerButton}
                      onClick={() => setIsFilterDrawerOpen(true)}
                    >
                      Filters
                    </button>
                  </div>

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
