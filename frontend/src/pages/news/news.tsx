import { Fragment, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/navbar/navbar";
import Footer from "../../components/footer/footer";
import Seo from "../../components/seo/seo";
import NewsItem from "../../components/newsItem/newsItem";
import styles from "./news.module.scss";
import useScrollAnimation from "../../../hooks/useScrollAnimation";
import { getAllNewsOrFallback, type NewsArticle } from "../../services/newsService";
import { getContentSection, type ContentSection } from "../../services/contentService";

// Number of items per page
const ITEMS_PER_PAGE = 4;

function News() {
  useScrollAnimation();

  // News items come from the admin-managed API, falling back to the site's
  // original static articles if that collection is empty or unreachable.
  const [newsData, setNewsData] = useState<NewsArticle[]>([]);
  useEffect(() => {
    getAllNewsOrFallback().then(setNewsData);
  }, []);

  // Hero text is editable in the admin's Site Content page; falls back to
  // the copy below if that section isn't set yet.
  const [heroContent, setHeroContent] = useState<ContentSection | null>(null);
  useEffect(() => {
    getContentSection("news-hero").then(setHeroContent);
  }, []);

  // Current page state, starts at 1
  const [currentPage, setCurrentPage] = useState(1);

  // Calculate total number of pages
  const totalPages = Math.ceil(newsData.length / ITEMS_PER_PAGE);

  // Get current page items
  const getCurrentPageItems = () => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return newsData.slice(startIndex, endIndex);
  };

  // Handle page change
  const handlePageChange = (page: number) => {
    // Make sure page is within bounds
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    // Scroll to top of news section when page changes
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Generate page numbers array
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
        title="News"
        description="Stay updated with the latest AKA Trading Est. news, milestones, and achievements that highlight our journey of growth and success."
        path="/news"
      />
      <Navbar transparent />
      <main className={styles.news_page}>
        {/* Banner Section */}
        <div className={styles.banner}>
          <div className="container">
            <h1 className="text-white">{heroContent?.title || "News"}</h1>
            <p className={styles.bannerLead}>
              {heroContent?.subtitle ||
                "Stay updated with the latest company news, milestones, and achievements that highlight our journey of growth and success."}
            </p>
          </div>
        </div>

        {/* News Section */}
        <section className={styles.news}>
          <div className="container">
            {/* Render only current page news items */}
            <div className={styles.newsList}>
              {getCurrentPageItems().map((item) => (
                <NewsItem
                  key={item.id}
                  id={item.id}
                  date_num={item.date_num}
                  date_year={item.date_year}
                  title={item.title}
                  description={item.description}
                  imageSrc={item.imageSrc}
                  imageAlt={item.imageAlt}
                  imageLeft={item.imageLeft}
                />
              ))}
            </div>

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

                  {/* Page Numbers - dynamically generated */}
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
          </div>
        </section>

        {/* Bottom Banner */}
        <div className={styles.bottom_banner}>
          <div className={styles.bottomBannerOverlay} />
          <div className={`container ${styles.promoBtn}`}>
            <h2 className="text-white">Ready to Get Started?</h2>
            <p className="text-white">
              Contact us today to discuss your future project!
            </p>
            <Link to="/contact/" className="btn-aka btn-aka-accent">
              Contact Us
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </Fragment>
  );
}

export default News;
