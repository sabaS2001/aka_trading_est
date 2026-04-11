import { Fragment, useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import NavBarDark from "../../components/navbarDark/navbarDark";
import Footer from "../../components/footer/footer";
import ProductAccordion from "../../components/productAccordin/productAccordin";
import styles from "./products.module.scss";
import useScrollAnimation from "../../../hooks/useScrollAnimation";
import { productData } from "../../../data/productData";

// Import types from productData instead of defining them locally
import type { Product, Category, Subcategory } from "../../../data/productData";

import "bootstrap";

const ITEMS_PER_PAGE = 9;

function Products() {
  useEffect(() => {
    document.title = "Products";
  }, []);

  useScrollAnimation();

  const { category, subcategory } = useParams();
  const navigate = useNavigate();

  const findCategory = (): Category => {
    if (category) {
      const found = productData.find(
        (c) => c.category.toLowerCase() === category.toLowerCase(),
      );
      if (found) return found;
    }
    return productData[0];
  };

  const findSubcategory = (cat: Category): Subcategory | null => {
    if (subcategory) {
      const found = cat.subcategories.find(
        (s) =>
          s.name.toLowerCase().replace(/ /g, "-") === subcategory.toLowerCase(),
      );
      if (found) return found;
    }
    return null;
  };

  const initialCategory = findCategory();
  const initialSubcategory = findSubcategory(initialCategory);

  const [openCategory, setOpenCategory] = useState<number | null>(
    initialCategory.id,
  );
  const [selectedCategory, setSelectedCategory] =
    useState<Category>(initialCategory);
  const [selectedSubcategory, setSelectedSubcategory] =
    useState<Subcategory | null>(initialSubcategory);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const cat = findCategory();
    const sub = findSubcategory(cat);
    setSelectedCategory(cat);
    setSelectedSubcategory(sub);
    setOpenCategory(cat.id);
    setCurrentPage(1);
  }, [category, subcategory]);

  const getProducts = (): Product[] => {
    if (selectedSubcategory) {
      return selectedSubcategory.products;
    }
    return selectedCategory.subcategories.flatMap((sub) => sub.products);
  };

  const getCurrentPageProducts = () => {
    const allProducts = getProducts();
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return allProducts.slice(startIndex, endIndex);
  };

  const totalPages = Math.ceil(getProducts().length / ITEMS_PER_PAGE);

  const getPageNumbers = () => {
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
    return pages;
  };

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCategoryClick = (category: Category) => {
    if (openCategory === category.id) {
      setOpenCategory(null);
    } else {
      setOpenCategory(category.id);
      navigate(`/products/${category.slug}`);
      setCurrentPage(1);
    }
  };

  const handleSubcategoryClick = (
    category: Category,
    subcategory: Subcategory,
  ) => {
    navigate(`/products/${category.slug}/${subcategory.slug}`);
    setCurrentPage(1);
  };

  const handleShowAll = (category: Category) => {
    navigate(`/products/${category.slug}`);
    setCurrentPage(1);
  };

  const getDisplayTitle = () => {
    if (selectedSubcategory) {
      return `${selectedCategory.category} - ${selectedSubcategory.name}`;
    }
    return selectedCategory.category;
  };

  return (
    <Fragment>
      <NavBarDark />
      <main className={styles.products_page}>
        <section className={styles.products_section}>
          <div className="container-fluid">
            <div className={`row ${styles.products_row}`}>

              {/* Left Column - Accordion Component */}
              <ProductAccordion
                productData={productData}
                openCategory={openCategory}
                selectedCategory={selectedCategory}
                selectedSubcategory={selectedSubcategory}
                onCategoryClick={handleCategoryClick}
                onSubcategoryClick={handleSubcategoryClick}
                onShowAll={handleShowAll}
              />

              {/* Right Column - Products Grid */}
              <div className={`col-12 col-lg-9 ${styles.products_column}`}>
                <h2 className={styles.category_title}>{getDisplayTitle()}</h2>

                <div className="row g-4">
                  {getCurrentPageProducts().map((product) => (
                    <div className="col-12 col-md-4" key={product.id}>
                      <div className={styles.product_card}>
                        <img
                          src={product.image}
                          alt={product.title}
                          className={styles.product_image}
                        />
                        <div className={styles.product_overlay}>
                          <h5 className={styles.product_title}>
                            {product.title}
                          </h5>
                          <Link
                            to={`/products/${selectedCategory.slug}/${
                              selectedSubcategory
                                ? selectedSubcategory.slug
                                : selectedCategory.subcategories.find((sub) =>
                                    sub.products.find((p) => p.id === product.id)
                                  )?.slug
                            }/${product.slug}`}
                            className={styles.product_link}
                          >
                            See Product <span>→</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className={`d-flex flex-row align-items-center justify-content-center mx-auto mt-5 ${styles.pagination}`}>
                    <ul className="pagination pagination-md">
                      <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                        <a
                          className="page-link"
                          href="#"
                          aria-label="Previous"
                          onClick={(e) => {
                            e.preventDefault();
                            handlePageChange(currentPage - 1);
                          }}
                        >
                          &laquo;
                        </a>
                      </li>
                      {getPageNumbers().map((page) => (
                        <li
                          key={page}
                          className={`page-item ${currentPage === page ? "active" : ""}`}
                        >
                          <a
                            className="page-link"
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              handlePageChange(page);
                            }}
                          >
                            {page}
                          </a>
                        </li>
                      ))}
                      <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                        <a
                          className="page-link"
                          href="#"
                          aria-label="Next"
                          onClick={(e) => {
                            e.preventDefault();
                            handlePageChange(currentPage + 1);
                          }}
                        >
                          &raquo;
                        </a>
                      </li>
                    </ul>
                  </div>
                )}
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