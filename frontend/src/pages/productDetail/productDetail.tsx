import { Fragment, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import NavBarDark from "../../components/navbarDark/navbarDark";
import Footer from "../../components/footer/footer";
import ProductBanner from "../../components/productsComponents/productsBanner";
import styles from "./productDetail.module.scss";
import { getProductBySlug } from "../../services/productService";
import type { Product, Thumbnail } from "../../../types/productData"; 
import Loader from "../../components/loader/loader";


function ProductDetail() {
  const { productSlug } = useParams<{ productSlug: string }>();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<string>("");
  const [selectedThumbnail, setSelectedThumbnail] = useState<Thumbnail | null>(null);
  const [selectedDecor, setSelectedDecor] = useState<string>("");
  const [activeTab, setActiveTab] = useState<"description" | "instructions" | "applications">("description");

  useEffect(() => {
    if (!productSlug) return;
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await getProductBySlug(productSlug);
        setProduct(data);
        setSelectedImage(data.image);

        if (data.thumbnails && data.thumbnails.length > 0) {
          setSelectedThumbnail(data.thumbnails[0]);
          setSelectedImage(data.thumbnails[0].url);
        }

        if (data.decors && data.decors.length > 0) {
          setSelectedDecor(data.decors[0]);
        }

        const firstAvailable = (["description", "instructions", "applications"] as const)
          .find((tab) => !!data[tab]);
        if (firstAvailable) setActiveTab(firstAvailable);

        document.title = data.title;
      } catch (err) {
        setError("Product not found.");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [productSlug]);

  if (loading) return <Loader />;
  if (error || !product) return <div className={styles.error}>{error}</div>;

  const hasThumbnails = product.thumbnails && product.thumbnails.length > 0;
  const hasDecors = product.decors && product.decors.length > 0;
  const isVideo = selectedThumbnail?.type === "video";
  const hasTabContent = product.description || product.instructions || product.applications;
  const hasBottomRow = hasTabContent || (product.featuredProperties && product.featuredProperties.length > 0);

  // Convert any YouTube URL format to embed URL
  const getEmbedUrl = (url: string) => {
    if (url.includes('youtube.com/embed/')) return url;
    if (url.includes('youtu.be/')) {
      const id = url.split('youtu.be/')[1].split('?')[0];
      return `https://www.youtube.com/embed/${id}`;
    }
    if (url.includes('youtube.com/watch?v=')) {
      const id = url.split('v=')[1].split('&')[0];
      return `https://www.youtube.com/embed/${id}`;
    }
    return url;
  };

  return (
    <Fragment>
      <NavBarDark />
      <main className={styles.product_detail_page}>

        <ProductBanner
          backgroundImage={selectedThumbnail?.url}
          title={product.title}
        />

        {/* Breadcrumb */}
        <nav className={styles.breadcrumb_nav} aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <Link to="/products">Products</Link>
            </li>
            <li className="breadcrumb-item">
              <Link to={`/products/${product.categorySlug}`}>
                {product.categoryName}
              </Link>
            </li>
            <li className="breadcrumb-item">
              <Link to={`/products/${product.categorySlug}/${product.subcategorySlug}`}>
                {product.subcategoryName}
              </Link>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              {product.title}
            </li>
          </ol>
        </nav>

        <section className={styles.product_detail_section}>
          <div className="container-fluid">

            {/* ── Title ── */}
            <div className={styles.title_row}>
              <h1 className={styles.product_title}>{product.title}</h1>
              {product.subtitle && (
                <p className={styles.product_subtitle}>{product.subtitle}</p>
              )}
            </div>

            {/* ── Row 1: Main Image | Decor Image ── */}
            <div className="row">

              {/* Left: Main Image + Thumbnails */}
              <div className={`col-12 col-lg-6 ${styles.image_column}`}>
                <div className={styles.main_image_container}>
                  {isVideo ? (
                    <iframe
                      src={getEmbedUrl(selectedImage)}
                      title={selectedThumbnail?.label}
                      className={styles.main_video}
                      allowFullScreen
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    />
                  ) : (
                    <>
                      <img
                        src={selectedImage}
                        alt={product.title}
                        className={styles.main_image}
                      />
                      {selectedThumbnail && (
                        <span className={styles.main_image_label}>
                          {selectedThumbnail.label}
                        </span>
                      )}
                    </>
                  )}
                </div>

                {/* Thumbnails */}
                {hasThumbnails && (
                  <div className={styles.thumbnail_row}>
                    {product.thumbnails!.map((thumb, index) => (
                      <div
                        key={index}
                        className={`${styles.thumbnail} ${selectedThumbnail?.url === thumb.url ? styles.active_thumbnail : ""}`}
                        onClick={() => {
                          setSelectedThumbnail(thumb);
                          setSelectedImage(thumb.url);
                        }}
                      >
                        {thumb.type === "video" ? (
                          <div className={styles.thumbnail_video_placeholder}>
                            <span className={styles.play_icon}>▶</span>
                          </div>
                        ) : (
                          <img src={thumb.url} alt={thumb.label} />
                        )}
                        <span className={styles.thumbnail_label}>{thumb.label}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Right: Decor Image + Decor Strip */}
              <div className={`col-12 col-lg-6 ${styles.image_column}`}>
                {hasDecors ? (
                  <>
                    <div className={styles.main_image_container}>
                      <img
                        src={selectedDecor}
                        alt={`${product.title} decor`}
                        className={styles.main_image}
                      />
                    </div>

                    <div className={styles.thumbnail_row}>
                      {product.decors!.map((url, index) => (
                        <div
                          key={index}
                          className={`${styles.thumbnail} ${selectedDecor === url ? styles.active_thumbnail : ""}`}
                          onClick={() => setSelectedDecor(url)}
                        >
                          <img src={url} alt={`${product.title} decor ${index + 1}`} />
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <div />
                )}
              </div>

            </div>

            {/* ── Row 2: Tabs | Featured Properties ── */}
            {hasBottomRow && (
              <div className={`row ${styles.bottom_row}`}>

                {hasTabContent && (
                  <div className={`col-12 col-lg-6 ${styles.info_column}`}>
                    <div className={styles.tabs}>
                      {(["description", "instructions", "applications"] as const)
                        .filter((tab) => !!product[tab])
                        .map((tab) => (
                          <button
                            key={tab}
                            className={`${styles.tab} ${activeTab === tab ? styles.active_tab : ""}`}
                            onClick={() => setActiveTab(tab)}
                          >
                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                          </button>
                        ))}
                    </div>

                    <div className={styles.tab_content}>
                      <p>{product[activeTab]}</p>
                    </div>

                    <div className={styles.contact_button}>
                      <Link to="/contact" className={styles.btn_contact}>
                        Inquire About This Product
                      </Link>
                    </div>
                  </div>
                )}

                {product.featuredProperties && product.featuredProperties.length > 0 && (
                  <div className={`col-12 col-lg-6 ${styles.info_column}`}>
                    <div className={styles.featured_properties}>
                      <h4>Featured Properties</h4>
                      <div className="row g-3 mt-2">
                        {product.featuredProperties.map((prop, index) => (
                          <div className="col-6" key={`prop-${index}`}>
                            <div className={styles.property_card}>
                              <img
                                src={`/assets/images/icons/${prop.icon}`}
                                alt={prop.label}
                                className={styles.property_icon}
                              />
                              <div>
                                <p className={styles.property_label}>{prop.label}</p>
                                {prop.value && (
                                  <p className={styles.property_value}>{prop.value}</p>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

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