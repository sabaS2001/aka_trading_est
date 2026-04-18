import "bootstrap";
import styles from "../../pages/products/products.module.scss";
import type { Category, Subcategory } from "../../../data/productData";


interface ProductAccordionProps {
  productData: Category[];
  openCategory: number | null;
  selectedCategory: Category;
  selectedSubcategory: Subcategory | null;
  onCategoryClick: (category: Category) => void;
  onSubcategoryClick: (category: Category, subcategory: Subcategory) => void;
  onShowAll: (category: Category) => void;
}

function ProductAccordion({
  productData,
  openCategory,
  selectedCategory,
  selectedSubcategory,
  onCategoryClick,
  onSubcategoryClick,
  onShowAll,
}: ProductAccordionProps) {
  return (
    <div className={`col-12 col-lg-3 ${styles.accordion_column}`}>
      <div className="accordion">
        {productData.map((category) => (
          <div className="accordion-item" key={category.id}>

            {/* Category Header */}
            <h2 className="accordion-header">
              <button
                className={`accordion-button ${
                  openCategory === category.id ? "" : "collapsed"
                }`}
                type="button"
                onClick={() => onCategoryClick(category)}
                aria-expanded={openCategory === category.id}
              >
                {category.category}
              </button>
            </h2>

            {/* Subcategories */}
            {openCategory === category.id && (
              <div className="accordion-collapse">
                <div className={`accordion-body ${styles.accordion_body}`}>
                  <ul>

                    {/* Show All option */}
                    <li
                      className={`${styles.subcategory_item} ${
                        selectedCategory.id === category.id &&
                        !selectedSubcategory
                          ? styles.active
                          : ""
                      }`}
                      onClick={() => onShowAll(category)}
                    >
                      All {category.category}
                    </li>

                    {/* Subcategories */}
                    {category.subcategories.map((subcategory) => (
                      <li
                        key={subcategory.id}
                        className={`${styles.subcategory_item} ${
                          selectedSubcategory?.id === subcategory.id &&
                          selectedCategory.id === category.id
                            ? styles.active
                            : ""
                        }`}
                        onClick={() => onSubcategoryClick(category, subcategory)}
                      >
                        {subcategory.name}
                      </li>
                    ))}

                  </ul>
                </div>
              </div>
            )}

          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductAccordion;