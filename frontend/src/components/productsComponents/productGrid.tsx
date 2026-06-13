import { Link } from "react-router-dom";
import type { Product } from "../../../types/productData";
import styles from "../../pages/products/products.module.scss";
import { IoArrowForwardCircleSharp } from "react-icons/io5";

type Props = {
  products: Product[];
};

function ProductGrid({ products }: Props) {
  return (
    <div className="row g-4">
      {products.map((product) => (
        <div className="col-12 col-md-4" key={product.slug}>

          <div className={styles.product_card_wrapper}>

            {/* Image + overlay */}
            <div className={styles.product_card}>
              <img
                src={product.image}
                alt={product.title}
                className={styles.product_image}
              />
              <div className={styles.product_overlay}>
                <h5 className={styles.product_overlay_title}>{product.title}</h5>
                <Link
                  to={`/products/${product.categorySlug}/${product.subcategorySlug}/${product.slug}`}
                  className={styles.product_link}
                >
                  See Product <span>→</span>
                </Link>
              </div>
            </div>

            {/* Static title + arrow — both disappear on hover */}
            <Link
              to={`/products/${product.categorySlug}/${product.subcategorySlug}/${product.slug}`}
              className={styles.product_static_footer}
            >
              <h5 className={styles.product_static_title}>{product.title}</h5>
              <span className={styles.product_static_arrow}><IoArrowForwardCircleSharp /></span>
            </Link>

          </div>

        </div>
      ))}
    </div>
  );
}

export default ProductGrid;