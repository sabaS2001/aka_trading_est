import { Fragment, useEffect, useState } from "react";
import NavBarDark from "../../components/navbarDark/navbarDark";
import Footer from "../../components/footer/footer";
import "bootstrap";
import styles from "./references.module.scss";
import useScrollAnimation from "../../../frontend/hooks/useScrollAnimation";

// Reference data array - easy to add more items
const referenceData = [
  {
    id: 1,
    imageSrc: "../assets/images/others/cladding.jpg",
    imageAlt: "AKA Building Cladding",
    category: "References",
    title: "AKA Building Cladding",
    description:
      "Exclusive HPL colors for cladding: Choose from 12+ shades backed by a 10-year warranty.",
  },
  {
    id: 2,
    imageSrc: "../assets/images/others/secondCladding.jpg",
    imageAlt: "AKA Building Cladding",
    category: "References",
    title: "AKA Building Cladding",
    description:
      "Transform your home with HPL cladding – over 12 colors available, guaranteed for 10 years.",
  },
  {
    id: 3,
    imageSrc: "../assets/images/others/thirdCladding.jpg",
    imageAlt: "AKA Building Cladding",
    category: "References",
    title: "AKA Building Cladding",
    description:
      "Transform your home with HPL cladding – over 12 colors available, guaranteed for 10 years.",
  },
  {
    id: 4,
    imageSrc: "../assets/images/others/fourthCladding.jpg",
    imageAlt: "AKA Building Cladding",
    category: "References",
    title: "AKA Building Cladding",
    description:
      "Exclusive HPL colors for cladding: Choose from 12+ shades backed by a 10-year warranty.",
  },
  {
    id: 5,
    imageSrc: "../assets/images/others/firstWood.jpg",
    imageAlt: "Wood Industry Supplier",
    category: "References",
    title: "Wood Industry Supplier",
    description:
      "Transform your home with HPL cladding – over 12 colors available, guaranteed for 10 years.",
  },
  {
    id: 6,
    imageSrc: "../assets/images/others/secondWood.jpg",
    imageAlt: "Wood Industry Supplier",
    category: "References",
    title: "Wood Industry Supplier",
    description:
      "Transform your home with HPL cladding – over 12 colors available, guaranteed for 10 years.",
  },
  {
    id: 7,
    imageSrc: "../assets/images/others/secondWood.jpg",
    imageAlt: "Wood Industry Supplier",
    category: "References",
    title: "Wood Industry Supplier",
    description:
      "Transform your home with HPL cladding – over 12 colors available, guaranteed for 10 years.",
  },
  {
    id: 8,
    imageSrc: "../assets/images/others/secondWood.jpg",
    imageAlt: "Wood Industry Supplier",
    category: "References",
    title: "Wood Industry Supplier",
    description:
      "Transform your home with HPL cladding – over 12 colors available, guaranteed for 10 years.",
  },
  // Add more reference items here and pagination will automatically update
];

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

  // Split current page items into rows of 3
  const getCurrentPageRows = () => {
    const items = getCurrentPageItems();
    const rows = [];
    for (let i = 0; i < items.length; i += 3) {
      rows.push(items.slice(i, i + 3));
    }
    return rows;
  };

  return (
    <Fragment>
      <NavBarDark />
      <main className={styles.reference_page}>
        {/* Banner Section */}
        <div
          className={`d-flex justify-content-center align-items-center mx-auto ${styles.banner}`}
        >
          <div className={`${styles.text} mt-5 pt-5`}>
            <h1 className="text-start">References</h1>
            <h5 className="text-center">
              Discover our portfolio of projects, showcasing our commitment to
              excellence and innovation in every build.
            </h5>
          </div>
          <svg viewBox="-10 -10 220 220" className={styles.banner_svg}>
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

        {/* Our Work Section */}
        <section className={styles.work}>
          {/* SVG Decoration */}
          <svg viewBox="-10 -10 220 220" className={styles.work_svg}>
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

          <div className={`container-fluid ${styles.container}`}>
            {/* Dynamically render rows of 3 items */}
            {getCurrentPageRows().map((row, rowIndex) => (
              <div
                key={rowIndex}
                className={`row align-items-md-center scroll-section ${styles.row}`}
              >
                {row.map((item) => (
                  <div className="col-md-4" key={item.id}>
                    <div
                      className={`h-auto bg-body-tertiary border rounded-3 ${styles.box}`}
                    >
                      <img
                        className="rounded-3"
                        src={item.imageSrc}
                        alt={item.imageAlt}
                      />
                      <div className="p-5">
                        <h6>{item.category}</h6>
                        <h2>{item.title}</h2>
                        <hr className="featurette-divider w-80 mx-auto my-2 py-2" />
                        <p>{item.description}</p>
                        <a
                          className={`text-black text-decoration-none ${styles.button}`}
                        >
                          View More
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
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
