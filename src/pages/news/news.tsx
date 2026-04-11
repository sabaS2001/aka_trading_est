import { Fragment, useEffect, useState } from "react";
import NavBarDark from "../../components/navbarDark/navbarDark";
import Footer from "../../components/footer/footer";
import NewsItem from "../../components/newsItem/newsItem";
import "bootstrap";
import styles from "./news.module.scss";
import useScrollAnimation from "../../../frontend/hooks/useScrollAnimation";

const newsData = [
  {
    id: 1,
    date_num: "11",
    date_year: "SEPT 2023",
    title: "2023 Window Door & Glass Exhibition Istanbul - Turkey",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    imageSrc: "../assets/images/news/firstNews.png",
    imageAlt: "2023 Window Door & Glass Exhibition Istanbul - Turkey",
    imageLeft: false,
  },
  {
    id: 2,
    date_num: "11",
    date_year: "SEPT 2023",
    title: "Training in Koronospan Design Center Sofia",
    description:
      "The company AKA Trading, which is the distributor of Kronoshpan for Jordan, was with us. The purpose of their visit was to train their sales team. Presented were: Our Kronobuild raw non-laminated board collection, Kronodesign laminated boards, our new global collection Trends Origin Stories, as well as an introduction to the company as a global producer of wood-based materials.",
    imageSrc: "../assets/images/news/secondNews.png",
    imageAlt: "Training in Koronospan Design Center Sofia",
    imageLeft: true,
  },
  {
    id: 3,
    date_num: "11",
    date_year: "SEPT 2023",
    title: "Amman Event AKA Trading Est - Koronospan 2023",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    imageSrc: "../assets/images/news/thirdNews.png",
    imageAlt: "Amman Event AKA Trading Est - Koronospan 2023",
    imageLeft: false,
  },
  {
    id: 4,
    date_num: "11",
    date_year: "SEPT 2023",
    title: "Amman Event AKA Trading Est - Koronospan 2023",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    imageSrc: "../assets/images/news/thirdNews.png",
    imageAlt: "Amman Event AKA Trading Est - Koronospan 2023",
    imageLeft: false,
  },
  {
    id: 5,
    date_num: "11",
    date_year: "SEPT 2023",
    title: "Amman Event AKA Trading Est - Koronospan 2023",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    imageSrc: "../assets/images/news/thirdNews.png",
    imageAlt: "Amman Event AKA Trading Est - Koronospan 2023",
    imageLeft: false,
  },
  // Add more news items here and pagination will automatically update
];

// Number of items per page
const ITEMS_PER_PAGE = 4;

function News() {
  useEffect(() => {
    document.title = "News";
  }, []);

  useScrollAnimation();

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
      <NavBarDark />
      <main className={styles.news_page}>
        {/* News Section */}
        <section className={styles.news}>
          {/* <!-- Banner Section --> */}
          <div
            id={styles.banner}
            className="d-flex justify-content-center align-items-center mx-auto"
          >
            <div className={`${styles.text} mt-5 pt-5`}>
              <h1 className={`${styles.h1} text-start`}>News</h1>
              <h5 className={`${styles.h2} text-center`}>
                Stay updated with the latest company news, milestones, and
                achievements that highlight our journey of growth and success.
              </h5>
            </div>
            <svg viewBox="-10 -10 220 220">
              <circle
                className={styles.big_circle}
                cx="100"
                cy="100"
                r="100"
              ></circle>
              <circle
                className={styles.small_circle}
                cx="100"
                cy="100"
                r="50"
              ></circle>
            </svg>
          </div>

          {/* Render only current page news items */}
          {getCurrentPageItems().map((item) => (
            <NewsItem
              key={item.id}
              date_num={item.date_num}
              date_year={item.date_year}
              title={item.title}
              description={item.description}
              imageSrc={item.imageSrc}
              imageAlt={item.imageAlt}
              imageLeft={item.imageLeft}
            />
          ))}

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
        </section>

        {/* Bottom Banner */}
        <div
          className={`d-flex justify-content-end mt-5 ${styles.bottom_banner}`}
        >
          <div
            className={`text-start d-flex flex-column align-items-start ${styles.promoBtn}`}
          >
            <div>
              <h1 className="text-white">Ready to Get Started?</h1>
              <h5 className="text-white">
                Contact us today to discuss your future project!
              </h5>
            </div>
            <a
              href="/contact"
              className="btn"
              role="button"
              aria-pressed="true"
            >
              Contact Us
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </Fragment>
  );
}

export default News;
