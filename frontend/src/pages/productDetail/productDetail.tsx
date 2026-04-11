import { Fragment, useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import NavBarDark from "../../components/navbarDark/navbarDark";
import Footer from "../../components/footer/footer";
import { productData } from "../../../data/productData";
import type { Product, Category, Subcategory } from "../../../data/productData";
import "bootstrap";
import styles from "./productDetail.module.scss";
import useScrollAnimation from "../../../hooks/useScrollAnimation";


function ProductDetail() {
  useScrollAnimation();

  const { category, subcategory, product } = useParams();
  const navigate = useNavigate();

  // Active tab state
  const [activeTab, setActiveTab] = useState<"description" | "instructions" | "applications">("description");

  // Selected image state for extra images
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Find category, subcategory and product from URL
  const findData = (): {
    foundCategory: Category | null;
    foundSubcategory: Subcategory | null;
    foundProduct: Product | null;
  } => {
    const foundCategory = productData.find(
      (c) => c.slug === category
    ) || null;

    const foundSubcategory = foundCategory?.subcategories.find(
      (s) => s.slug === subcategory
    ) || null;

    const foundProduct = foundSubcategory?.products.find(
      (p) => p.slug === product
    ) || null;

    return { foundCategory, foundSubcategory, foundProduct };
  };

  const { foundCategory, foundSubcategory, foundProduct } = findData();

  // Set page title and default selected image
  useEffect(() => {
    if (foundProduct) {
      document.title = foundProduct.title;
      setSelectedImage(foundProduct.image);
    } else {
      // Redirect to products page if product not found
      navigate("/products");
    }
  }, [foundProduct]);

  if (!foundProduct || !foundCategory || !foundSubcategory) {
    return null;
  }

  return (
    <Fragment>
      <NavBarDark />
      <main className={styles.product_detail_page}>

        {/* Breadcrumb */}
        <nav className={styles.breadcrumb_nav} aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <Link to="/products">Products</Link>
            </li>
            <li className="breadcrumb-item">
              <Link to={`/products/${foundCategory.slug}`}>
                {foundCategory.category}
              </Link>
            </li>
            <li className="breadcrumb-item">
              <Link to={`/products/${foundCategory.slug}/${foundSubcategory.slug}`}>
                {foundSubcategory.name}
              </Link>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              {foundProduct.title}
            </li>
          </ol>
        </nav>

        {/* Main Content */}
        <section className={styles.product_detail_section}>
          <div className="container-fluid">
            <div className="row">

              {/* Left Side - Product Info */}
              <div className={`col-12 col-lg-6 ${styles.info_column}`}>

                {/* Title */}
                <h1 className={styles.product_title}>{foundProduct.title}</h1>
                <hr className={styles.divider} />

                {/* Tabs */}
                <div className={styles.tabs}>
                  <button
                    className={`${styles.tab} ${activeTab === "description" ? styles.active_tab : ""}`}
                    onClick={() => setActiveTab("description")}
                  >
                    Description
                  </button>
                  <button
                    className={`${styles.tab} ${activeTab === "instructions" ? styles.active_tab : ""}`}
                    onClick={() => setActiveTab("instructions")}
                  >
                    Instructions
                  </button>
                  <button
                    className={`${styles.tab} ${activeTab === "applications" ? styles.active_tab : ""}`}
                    onClick={() => setActiveTab("applications")}
                  >
                    Applications
                  </button>
                </div>

                {/* Tab Content */}
                <div className={styles.tab_content}>
                  {activeTab === "description" && (
                    <p>{foundProduct.description}</p>
                  )}
                  {activeTab === "instructions" && (
                    <p>{foundProduct.instructions}</p>
                  )}
                  {activeTab === "applications" && (
                    <p>{foundProduct.applications}</p>
                  )}
                </div>

                {/* Featured Properties - Optional */}
                {foundProduct.featuredProperties && (
                  <div className={styles.featured_properties}>
                    <h4>Featured Properties</h4>
                    <div className="row g-3 mt-2">
                      {foundProduct.featuredProperties.map((prop, index) => (
                        <div className="col-6" key={index}>
                          <div className={styles.property_card}>
                            <span className={styles.property_icon}>{prop.icon}</span>
                            <div>
                              <p className={styles.property_label}>{prop.label}</p>
                              <p className={styles.property_value}>{prop.value}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Download PDFs */}
                <div className={styles.pdfs}>
                  <h4>Downloads</h4>
                  <div className={styles.pdf_list}>
                    {foundProduct.pdfs.map((pdf, index) => (
                      <a
                        key={index}
                        href={pdf.file}
                        target="_blank"
                        rel="noreferrer"
                        className={styles.pdf_item}
                        download
                      >
                        <span className={styles.pdf_icon}>📄</span>
                        <span>{pdf.name}</span>
                        <span className={styles.pdf_download}>↓</span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Contact Button */}
                <div className={styles.contact_button}>
                  <Link to="/contact" className={styles.btn_contact}>
                    Inquire About This Product
                  </Link>
                </div>

              </div>

              {/* Right Side - Product Images */}
              <div className={`col-12 col-lg-6 ${styles.image_column}`}>

                {/* Main Image */}
                <div className={styles.main_image_container}>
                  <img
                    src={selectedImage || foundProduct.image}
                    alt={foundProduct.title}
                    className={styles.main_image}
                  />
                </div>

                {/* Extra Images - Optional */}
                {foundProduct.extraImages && (
                  <div className={styles.extra_images}>
                    {/* Show main image as first thumbnail */}
                    <div
                      className={`${styles.thumbnail} ${
                        selectedImage === foundProduct.image ? styles.active_thumbnail : ""
                      }`}
                      onClick={() => setSelectedImage(foundProduct.image)}
                    >
                      <img
                        src={foundProduct.image}
                        alt={foundProduct.title}
                      />
                    </div>

                    {/* Extra image thumbnails */}
                                        {foundProduct.extraImages.map((img) => (
                      <div
                        key={img.id}
                        className={`${styles.thumbnail} ${
                          selectedImage === img.image ? styles.active_thumbnail : ""
                        }`}
                        onClick={() => setSelectedImage(img.image)}
                      >
                        <img src={img.image} alt={img.alt} />
                      </div>
                    ))}
                  </div>
                )}

              </div>
            </div>

            {/* Related Products - Optional */}
            {foundProduct.relatedProducts && (
              <div className={styles.related_products}>
                <h4>Related Products</h4>
                <div className="row g-4 mt-2">
                  {foundProduct.relatedProducts.map((related) => (
                    <div className="col-6 col-md-3" key={related.id}>
                      <Link
                        to={`/products/${related.categorySlug}/${related.subcategorySlug}/${related.slug}`}
                        className={styles.related_card}
                      >
                        <div className={styles.related_image_container}>
                          <img
                            src={related.image}
                            alt={related.title}
                            className={styles.related_image}
                          />
                          <div className={styles.related_overlay}>
                            <span>See Product →</span>
                          </div>
                        </div>
                        <p className={styles.related_title}>{related.title}</p>
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </section>

      </main>
      <Footer />
    </Fragment>
  );
}

export default ProductDetail;
                    