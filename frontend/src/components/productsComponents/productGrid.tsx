import { useState } from "react";
import type { Product } from "../../../types/productData";
import styles from "../../pages/products/products.module.scss";
import { IoArrowForwardCircleSharp } from "react-icons/io5";

type Props = {
  products: Product[];
  onSelectProduct: (slug: string) => void;
};

function ProductCard({ product, onSelect }: { product: Product; onSelect: () => void }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={onSelect}
      className={styles.product_card_wrapper}
      data-product-card="true"
    >
      <div className={styles.product_card}>
        {imageFailed ? (
          <div className={styles.product_image_fallback}>
            <span>Image unavailable</span>
          </div>
        ) : (
          <img
            src={product.image}
            alt={product.title}
            className={styles.product_image}
            onError={() => setImageFailed(true)}
          />
        )}
      </div>

      <div className={styles.product_footer}>
        <h5 className={styles.product_title}>{product.title}</h5>
        <span className={styles.product_arrow}>
          <IoArrowForwardCircleSharp />
        </span>
      </div>
    </button>
  );
}

function ProductGrid({ products, onSelectProduct }: Props) {
  return (
    <div className="row g-4">
      {products.map((product) => (
        <div className="col-12 col-md-4" key={product.slug}>
          <ProductCard product={product} onSelect={() => onSelectProduct(product.slug)} />
        </div>
      ))}
    </div>
  );
}

export default ProductGrid;
