import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import styles from "./productDetailModal.module.scss";
import { getProductBySlug } from "../../services/productService";
import type { Product, Thumbnail } from "../../../types/productData";
import { IoClose } from "react-icons/io5";

interface Props {
  productSlug: string | null;
  onClose: () => void;
}

function ProductDetailModal({ productSlug, onClose }: Props) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [selectedThumbnail, setSelectedThumbnail] = useState<Thumbnail | null>(null);
  const [activeTab, setActiveTab] = useState<"description" | "instructions" | "applications">("description");

  // Fetch the product whenever a new slug is opened.
  useEffect(() => {
    if (!productSlug) return;

    const fetchProduct = async () => {
      setLoading(true);
      setError(null);
      setProduct(null);

      try {
        const data = await getProductBySlug(productSlug);
        setProduct(data);
        setSelectedImage(data.thumbnails?.[0]?.url ?? data.image);
        setSelectedThumbnail(data.thumbnails?.[0] ?? null);

        const firstAvailable = (["description", "instructions", "applications"] as const)
          .find((tab) => !!data[tab]);
        setActiveTab(firstAvailable ?? "description");
      } catch {
        setError("This product couldn't be found.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productSlug]);

  // Lock body scroll + close on Escape while the modal is open.
  useEffect(() => {
    if (!productSlug) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [productSlug, onClose]);

  if (!productSlug) return null;

  const hasThumbnails = !!product?.thumbnails?.length;
  const hasDecors = !!product?.decors?.length;
  const isVideo = selectedThumbnail?.type === "video";
  const hasTabContent = !!(product?.description || product?.instructions || product?.applications);
  const hasFeaturedProperties = !!product?.featuredProperties?.length;

  const getEmbedUrl = (url: string) => {
    if (url.includes("youtube.com/embed/")) return url;
    if (url.includes("youtu.be/")) {
      const id = url.split("youtu.be/")[1].split("?")[0];
      return `https://www.youtube.com/embed/${id}`;
    }
    if (url.includes("youtube.com/watch?v=")) {
      const id = url.split("v=")[1].split("&")[0];
      return `https://www.youtube.com/embed/${id}`;
    }
    return url;
  };

  return (
    <div
      className={styles.backdrop}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="presentation"
    >
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-label={product?.title ?? "Product details"}
      >
        <button type="button" className={styles.closeBtn} onClick={onClose} aria-label="Close">
          <IoClose />
        </button>

        {loading && (
          <div className={styles.statusState}>
            <div className={styles.spinner} />
          </div>
        )}

        {!loading && error && (
          <div className={styles.statusState}>
            <h3>{error}</h3>
            <p>It may have been moved or is no longer available.</p>
            <button type="button" className="btn-aka btn-aka-outline" onClick={onClose}>
              Close
            </button>
          </div>
        )}

        {!loading && !error && product && (
          <div className={styles.body}>
            <div className={styles.gallery}>
              <div className={styles.mainImageContainer}>
                {isVideo ? (
                  <iframe
                    src={getEmbedUrl(selectedImage)}
                    title={selectedThumbnail?.label}
                    className={styles.mainVideo}
                    allowFullScreen
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  />
                ) : (
                  <>
                    <img src={selectedImage} alt={product.title} className={styles.mainImage} />
                    {selectedThumbnail && (
                      <span className={styles.imageLabel}>{selectedThumbnail.label}</span>
                    )}
                  </>
                )}
              </div>

              {hasThumbnails && (
                <div className={styles.thumbRow}>
                  {product.thumbnails!.map((thumb, index) => (
                    <button
                      type="button"
                      key={index}
                      className={`${styles.thumb} ${selectedThumbnail?.url === thumb.url ? styles.thumbActive : ""}`}
                      onClick={() => {
                        setSelectedThumbnail(thumb);
                        setSelectedImage(thumb.url);
                      }}
                    >
                      {thumb.type === "video" ? (
                        <span className={styles.playIcon}>▶</span>
                      ) : (
                        <img src={thumb.url} alt={thumb.label} />
                      )}
                    </button>
                  ))}
                </div>
              )}

              {hasDecors && (
                <>
                  <p className={styles.decorLabel}>Available decors</p>
                  <div className={styles.thumbRow}>
                    {product.decors!.map((url, index) => (
                      <button
                        type="button"
                        key={index}
                        className={`${styles.thumb} ${!selectedThumbnail && selectedImage === url ? styles.thumbActive : ""}`}
                        onClick={() => {
                          setSelectedThumbnail(null);
                          setSelectedImage(url);
                        }}
                      >
                        <img src={url} alt={`${product.title} decor ${index + 1}`} />
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className={styles.info}>
              <span className={styles.eyebrow}>
                {product.categoryName}{product.subcategoryName ? ` / ${product.subcategoryName}` : ""}
              </span>
              <h2 className={styles.title}>{product.title}</h2>
              {product.subtitle && <p className={styles.subtitle}>{product.subtitle}</p>}

              {hasTabContent && (
                <>
                  <div className={styles.tabs}>
                    {(["description", "instructions", "applications"] as const)
                      .filter((tab) => !!product[tab])
                      .map((tab) => (
                        <button
                          type="button"
                          key={tab}
                          className={`${styles.tab} ${activeTab === tab ? styles.tabActive : ""}`}
                          onClick={() => setActiveTab(tab)}
                        >
                          {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </button>
                      ))}
                  </div>
                  <p className={styles.tabContent}>{product[activeTab]}</p>
                </>
              )}

              {hasFeaturedProperties && (
                <div className={styles.properties}>
                  {product.featuredProperties!.map((prop, index) => (
                    <div className={styles.propertyCard} key={index}>
                      <img
                        src={`/assets/images/icons/${prop.icon}`}
                        alt={`${prop.label} icon`}
                        className={styles.propertyIcon}
                      />
                      <div>
                        <p className={styles.propertyLabel}>{prop.label}</p>
                        {prop.value && <p className={styles.propertyValue}>{prop.value}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <Link to="/contact/" className={`btn-aka btn-aka-primary ${styles.inquireBtn}`} onClick={onClose}>
                Inquire About This Product
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductDetailModal;
