import { Fragment, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/navbar/navbar";
import Footer from "../../components/footer/footer";
import Seo from "../../components/seo/seo";
import styles from "./references.module.scss";
import useScrollAnimation from "../../../hooks/useScrollAnimation";
import { getAllReferencesOrFallback, type ReferenceArticle } from "../../services/referenceService";
import { getContentSection, type ContentSection } from "../../services/contentService";

// Number of items per page (3 per row, 2 rows = 6 per page)
const ITEMS_PER_PAGE = 6;

function References() {
  useScrollAnimation();

  // References come from the admin-managed API, falling back to the site's
  // original static project list if that collection is empty or unreachable.
  const [referenceData, setReferenceData] = useState<ReferenceArticle[]>([]);
  useEffect(() => {
    getAllReferencesOrFallback().then(setReferenceData);
  }, []);

  // Hero text is editable in the admin's Site Content page; falls back to
  // the copy below if that section isn't set yet.
  const [heroContent, setHeroContent] = useState<ContentSection | null>(null);
  useEffect(() => {
    getContentSection("references-hero").then(setHeroContent);
  }, []);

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
      <Seo
        title="References"
        description="Discover AKA Trading Est.'s portfolio of projects, showcasing our commitment to excellence and innovation in every build."
        path="/reference"
      />
      <Navbar transparent />
      <main className={styles.reference_page}>
        {/* Banner Section */}
        <div className={styles.banner}>
          <div className="container">
            <h1 className="text-white">{heroContent?.title || "References"}</h1>
            <p className={styles.bannerLead}>
              {heroContent?.subtitle ||
                "Discover our portfolio of projects, showcasing our commitment to excellence and innovation in every build."}
            </p>
          </div>
        </div>

        {/* Intro Section */}
        <section className={`${styles.intro} scroll-section`}>
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-7">
                <span className="eyebrow">Proven Track Record</span>
                <h2 className={styles.introHeading}>
                  Trusted on Projects Across Jordan
                </h2>
                <p className="lead">
                  Since 1988, AKA Trading Est. has supplied the materials behind homes,
                  developments, and commercial builds throughout the region. The work on this
                  page is a selection of completed projects where our cladding, wood industry,
                  and construction products were put to the test — and delivered.
                </p>
              </div>
              <div className="col-lg-5">
                <div className="row g-4">
                  <div className="col-6">
                    <div className={`card-aka ${styles.statCard}`}>
                      <span className={styles.statNumber}>35+</span>
                      <span className={styles.statLabel}>Years of Experience</span>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className={`card-aka ${styles.statCard}`}>
                      <span className={styles.statNumber}>{referenceData.length}+</span>
                      <span className={styles.statLabel}>Completed Projects</span>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className={`card-aka ${styles.statCard}`}>
                      <span className={styles.statNumber}>12+</span>
                      <span className={styles.statLabel}>HPL Cladding Colors</span>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className={`card-aka ${styles.statCard}`}>
                      <span className={styles.statNumber}>10yr</span>
                      <span className={styles.statLabel}>Product Warranty</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Work Section */}
        <section className={styles.work}>
          <div className="container">
            <div className="section-heading center">
              <span className="eyebrow">Our Work</span>
              <h2>Featured Projects</h2>
            </div>
            <div className="row g-4">
              {getCurrentPageItems().map((item) => (
                <div className="col-md-4 scroll-section" key={item.id}>
                  <Link to={`/reference/${item.id}`} className={`card-aka hoverable ${styles.box}`}>
                    <div className={styles.imageWrap}>
                      <img src={item.imageSrc} alt={item.imageAlt} />
                    </div>
                    <div className={styles.cardBody}>
                      <span className="eyebrow">{item.category}</span>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                      <span className={styles.readMore}>
                        View Project <span>&rarr;</span>
                      </span>
                    </div>
                  </Link>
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
