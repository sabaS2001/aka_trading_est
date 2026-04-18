import { Fragment, useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import NavBarDark from "../../components/navbarDark/navbarDark";
import Footer from "../../components/footer/footer";
import styles from "./productDetail.module.scss";

// ✅ Temporary hardcoded data for testing
const tempProduct = {
  title: "HPL Cladding 1",
  image: "/assets/images/products/test.jpg",
  description:
    "High Pressure Laminate (HPL) cladding is a durable and versatile exterior cladding solution. It offers excellent resistance to weathering, UV radiation, and impact, making it ideal for both residential and commercial buildings.",
  instructions:
    "1. Ensure the surface is clean and dry before installation. 2. Use appropriate fixings for the substrate. 3. Maintain a minimum gap of 8mm between panels. 4. Apply sealant to all cut edges. 5. Follow manufacturer guidelines for expansion gaps.",
  applications:
    "Suitable for exterior wall cladding, facade systems, balcony panels, and architectural features. Ideal for both new construction and renovation projects.",
  featuredProperties: [
    { icon: "🌧️", label: "Weather Resistance", value: "Excellent" },
    { icon: "☀️", label: "UV Resistance", value: "High" },
    { icon: "🔥", label: "Fire Rating", value: "Class B" },
    { icon: "📏", label: "Thickness", value: "6mm - 12mm" },
  ],
  pdfs: [
    { name: "Technical Data Sheet", file: "/assets/pdfs/hpl1-technical.pdf" },
    { name: "Installation Guide", file: "/assets/pdfs/hpl1-installation.pdf" },
    { name: "Warranty Certificate", file: "/assets/pdfs/hpl1-warranty.pdf" },
  ],
  extraImages: [
    { id: 1, image: "/assets/images/products/test.jpg", alt: "HPL Cladding Detail 1" },
    { id: 2, image: "/assets/images/products/test.jpg", alt: "HPL Cladding Detail 2" },
    { id: 3, image: "/assets/images/products/test.jpg", alt: "HPL Cladding Detail 3" },
  ],
  relatedProducts: [
    {
      id: 2,
      title: "HPL Cladding 2",
      image: "/assets/images/products/test.jpg",
      categorySlug: "cladding",
      subcategorySlug: "hpl-cladding",
    },
    {
      id: 3,
      title: "HPL Cladding 3",
      image: "/assets/images/products/test.jpg",
      categorySlug: "cladding",
      subcategorySlug: "hpl-cladding",
    },
    {
      id: 4,
      title: "Aluminum Cladding 1",
      image: "../assets/images/products/test.jpg",
      categorySlug: "cladding",
      subcategorySlug: "aluminum-cladding",
    },
  ],
};

const tempCategory = {
  category: "Cladding",
  slug: "cladding",
};

const tempSubcategory = {
  name: "HPL Cladding",
  slug: "hpl-cladding",
};

function ProductDetail() {
  const [activeTab, setActiveTab] = useState<
    "description" | "instructions" | "applications"
  >("description");

  const [selectedImage, setSelectedImage] = useState<string>(tempProduct.image);

  useEffect(() => {
    document.title = tempProduct.title;
  }, []);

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
              <Link to={`/products/${tempCategory.slug}`}>
                {tempCategory.category}
              </Link>
            </li>
            <li className="breadcrumb-item">
              <Link to={`/products/${tempCategory.slug}/${tempSubcategory.slug}`}>
                {tempSubcategory.name}
              </Link>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              {tempProduct.title}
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
                <h1 className={styles.product_title}>{tempProduct.title}</h1>


                {/* Tabs */}
                <div className={styles.tabs}>
                  {(["description", "instructions", "applications"] as const).map(
                    (tab) => (
                      <button
                        key={tab}
                        className={`${styles.tab} ${
                          activeTab === tab ? styles.active_tab : ""
                        }`}
                        onClick={() => setActiveTab(tab)}
                      >
                        {tab.charAt(0).toUpperCase() + tab.slice(1)}
                      </button>
                    )
                  )}
                </div>

                {/* Tab Content */}
                <div className={styles.tab_content}>
                  <p>{tempProduct[activeTab]}</p>
                </div>

                {/* Featured Properties */}
                <div className={styles.featured_properties}>
                  <h4>Featured Properties</h4>
                  <div className="row g-3 mt-2">
                    {tempProduct.featuredProperties.map((prop, index) => (
                      <div className="col-6" key={`prop-${index}`}>
                        <div className={styles.property_card}>
                          <span className={styles.property_icon}>
                            {prop.icon}
                          </span>
                          <div>
                            <p className={styles.property_label}>
                              {prop.label}
                            </p>
                            <p className={styles.property_value}>
                              {prop.value}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Download PDFs */}
                <div className={styles.pdfs}>
                  <h4>Downloads</h4>
                  <div className={styles.pdf_list}>
                    {tempProduct.pdfs.map((pdf, index) => (
                      <a
                        key={`pdf-${index}`}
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
                    src={"../assets/images/products/test.jpg"}
                    alt={tempProduct.title}
                    className={styles.main_image}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </Fragment>
  );
}

export default ProductDetail;