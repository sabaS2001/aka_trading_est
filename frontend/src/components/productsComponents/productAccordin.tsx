import "bootstrap";
import styles from "../../pages/products/products.module.scss";
import type { Category, Subcategory } from "../../../types/productData";

interface ProductAccordionProps {
  categories: Category[];
  subcategories: Subcategory[];
  openCategory: string | null;
  selectedCategory: string | null;
  selectedSubcategory: string | null;
  onCategoryClick: (categorySlug: string) => void;
  onSubcategoryClick: (subcategorySlug: string) => void;
  onShowAll: () => void;
}

function ProductAccordion({
  categories,
  subcategories,
  openCategory,
  selectedCategory,
  selectedSubcategory,
  onCategoryClick,
  onSubcategoryClick,
}: ProductAccordionProps) {

  // Sort categories by order field
  const sortedCategories = [...categories].sort((a, b) => a.id - b.id);

  return (
    <div className={`col-12 col-lg-3 ${styles.accordion_column}`}>
      <div className="accordion">

        {sortedCategories.map((category) => {
          const categorySubs = subcategories.filter(
            (s) => s.categorySlug === category.slug
          );

          const isOpen = openCategory === category.slug;

          return (
            <div className="accordion-item" key={category.slug}>

              {/* Category Header */}
              <h2 className="accordion-header">
                <button
                  className={`accordion-button ${isOpen ? "" : "collapsed"}`}
                  type="button"
                  onClick={() => onCategoryClick(category.slug)}
                  aria-expanded={isOpen}
                >
                  {category.name}
                </button>
              </h2>

              {/* Subcategories */}
              {isOpen && (
                <div className="accordion-collapse">
                  <div className={`accordion-body ${styles.accordion_body}`}>
                    <ul>

                      {/* All [Category] option */}
                      <li
                        className={`${styles.subcategory_item} ${
                          selectedCategory === category.slug && !selectedSubcategory
                            ? styles.active
                            : ""
                        }`}
                        onClick={() => onCategoryClick(category.slug)}
                      >
                        All {category.name}
                      </li>

                      {/* Subcategory items */}
                      {categorySubs.map((subcategory) => (
                        <li
                          key={subcategory.slug}
                          className={`${styles.subcategory_item} ${
                            selectedSubcategory === subcategory.slug
                              ? styles.active
                              : ""
                          }`}
                          onClick={() => onSubcategoryClick(subcategory.slug)}
                        >
                          {subcategory.name}
                        </li>
                      ))}

                    </ul>
                  </div>
                </div>
              )}

            </div>
          );
        })}

      </div>
    </div>
  );
}

export default ProductAccordion;