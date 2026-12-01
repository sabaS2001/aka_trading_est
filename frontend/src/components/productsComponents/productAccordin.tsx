import { IoClose } from "react-icons/io5";
import styles from "../../pages/products/products.module.scss";
import type { Category, Subcategory } from "../../../types/productData";

interface ProductAccordionProps {
  categories: Category[];
  subcategories: Subcategory[];
  selectedCategory: string | null;
  selectedSubcategory: string | null;
  onCategoryClick: (categorySlug: string) => void;
  onSubcategoryClick: (subcategorySlug: string) => void;
  onShowAll: () => void;
  isDrawerOpen: boolean;
  onCloseDrawer: () => void;
}

function ProductAccordion({
  categories,
  subcategories,
  selectedCategory,
  selectedSubcategory,
  onCategoryClick,
  onSubcategoryClick,
  onShowAll,
  isDrawerOpen,
  onCloseDrawer,
}: ProductAccordionProps) {

  // Sort categories by order field
  const sortedCategories = [...categories].sort((a, b) => a.id - b.id);

  return (
    <>
      {/* Backdrop — mobile/tablet only, shown while the filter drawer is open */}
      <div
        className={`${styles.filterBackdrop} ${isDrawerOpen ? styles.filterBackdropVisible : ""}`}
        onClick={onCloseDrawer}
        aria-hidden="true"
      />

      <div
        className={`col-12 col-lg-3 ${styles.accordion_column} ${isDrawerOpen ? styles.accordion_column_open : ""}`}
      >
        {/* Drawer header — mobile/tablet only (hidden at lg+ via CSS) */}
        <div className={styles.filterDrawerHeader}>
          <span>Filters</span>
          <button
            type="button"
            className={styles.filterCloseButton}
            onClick={onCloseDrawer}
            aria-label="Close filters"
          >
            <IoClose />
          </button>
        </div>

        <div
          className={`${styles.subcategory_item} ${styles.allProductsItem} ${
            !selectedCategory && !selectedSubcategory ? styles.active : ""
          }`}
          onClick={onShowAll}
        >
          All Products
        </div>

        {/* Every category's subcategories are always visible — no collapse/expand */}
        {sortedCategories.map((category) => {
          const categorySubs = subcategories.filter(
            (s) => s.categorySlug === category.slug
          );

          return (
            <div className={styles.categoryGroup} key={category.slug}>
              <button
                type="button"
                className={`${styles.categoryHeader} ${
                  selectedCategory === category.slug ? styles.categoryHeaderActive : ""
                }`}
                onClick={() => onCategoryClick(category.slug)}
              >
                {category.name}
              </button>

              <ul className={styles.accordion_body}>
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
          );
        })}

      </div>
    </>
  );
}

export default ProductAccordion;
