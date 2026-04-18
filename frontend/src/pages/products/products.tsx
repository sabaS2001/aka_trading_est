import { Fragment, useEffect } from "react";
import NavBarDark from "../../components/navbarDark/navbarDark";
import Footer from "../../components/footer/footer";
import ProductAccordion from "../../components/productsComponents/productAccordin";
import ProductGrid from "../../components/productsComponents/productGrid";
import ProductPagination from "../../components/productsComponents/productPagination";
import { useProductFilter } from "../../../hooks/useProductFilter";
import { usePagination } from "../../../hooks/usePagination";
import { productData } from "../../../data/productData";
import styles from "./products.module.scss";
import useScrollAnimation from "../../../hooks/useScrollAnimation";

function Products() {
  useEffect(() => { document.title = "Products"; }, []);
  useScrollAnimation();

  // All logic is now in hooks! 🎉
  const {
    openCategory,
    selectedCategory,
    selectedSubcategory,
    getProducts,
    getDisplayTitle,
    handleCategoryClick,
    handleSubcategoryClick,
    handleShowAll,
  } = useProductFilter();

  const { currentPage, totalPages, currentProducts, handlePageChange } =
    usePagination(getProducts());

  return (
    <Fragment>
      <NavBarDark />
      <main className={styles.products_page}>
        <section className={`w-100 ${styles.products_section}`}>
          <div className="container-fluid">
            <div className={`row ${styles.products_row}`}>
              {/* Sidebar */}
              <ProductAccordion
                productData={productData}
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

                <ProductGrid
                  products={currentProducts}
                  selectedCategory={selectedCategory}
                  selectedSubcategory={selectedSubcategory}
                />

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