import { Fragment, useEffect, useState } from "react";
import Navbar from "../../components/navbar/navbar";
import Footer from "../../components/footer/footer";
import styles from "./references.module.scss";
import useScrollAnimation from "../../../hooks/useScrollAnimation";
import referenceData  from "../../../data/reference.ts";

// Number of items per page (3 per row, 2 rows = 6 per page)
const ITEMS_PER_PAGE = 6;

function References() {
  useEffect(() => {
    document.title = "References";
  }, []);

  useScrollAnimation();


  const [currentPage, setCurrentPage] = useState(1);

  // Calculate total pages
  const totalPages = Math.ceil(referenceData.length / ITEMS_PER_PAGE);

  // Get current page items
  const getCurrentPageItems = () => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return referenceData.slice(startIndex, endIndex);
  };

  // Handle page change
  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Generate page numbers
  const getPageNumbers = () => {
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <Fragment>
      <Navbar />
      <main className={styles.reference_page}>
        {/* Banner Section */}
        <div className={styles.banner}>
          <div className="container">
            <h1 className="text-white">References</h1>
            <p className={styles.bannerLead}>
              Discover our portfolio of projects, showcasing our commitment to
              excellence and innovation in every build.
            </p>
          </div>
        </div>

        {/* Our Work Section */}
        <section className={styles.work}>
          <div className="container">
            <div className="row g-4">
              {getCurrentPageItems().map((item) => (
                <div className="col-md-4 scroll-section" key={item.id}>
                  <div className={`card-aka hoverable ${styles.box}`}>
                    <div className={styles.imageWrap}>
                      <img src={item.imageSrc} alt={item.imageAlt} />
                    </div>
                    <div className={styles.cardBody}>
                      <span className="eyebrow">{item.category}</span>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pagination - only shows if more than ITEMS_PER_PAGE items */}
        {totalPages > 1 && (
          <div
            className={`d-flex flex-row align-items-center justify-content-center mx-auto mt-5 ${styles.pagination}`}
          >
            <ul className="pagination pagination-md">
              {/* Previous Button */}
              <li
                className={`page-item ${currentPage === 1 ? "disabled" : ""}`}
              >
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

              {/* Page Numbers */}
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

              {/* Next Button */}
              <li
                className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}
              >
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
      </main>
      <Footer />
    </Fragment>
  );
}

export default References;
