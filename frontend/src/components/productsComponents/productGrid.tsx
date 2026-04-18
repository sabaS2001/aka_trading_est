// Handles ONLY showing product cards
import { Link } from "react-router-dom";
import type { Product, Category, Subcategory } from "../../../data/productData";
import styles from "../../pages/products/products.module.scss";

type Props = {
  products: Product[];
  selectedCategory: Category;
  selectedSubcategory: Subcategory | null;
};

function ProductGrid({ products, selectedCategory, selectedSubcategory }: Props) {
  return (
    <div className="row g-4">
      {products.map((product) => (
        <div className="col-12 col-md-4" key={product.id}>
          <div className={styles.product_card}>
            <img
              src={product.image}
              alt={product.title}
              className={styles.product_image}
            />
            <div className={styles.product_overlay}>
              <h5 className={styles.product_title}>{product.title}</h5>
              <Link
                to={`/products/${selectedCategory.slug}/${
                  selectedSubcategory
                    ? selectedSubcategory.slug
                    : selectedCategory.subcategories.find((sub) =>
                        sub.products.find((p) => p.id === product.id)
                      )?.slug
                }/${product.slug}`}
                className={styles.product_link}
              >
                See Product <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductGrid;