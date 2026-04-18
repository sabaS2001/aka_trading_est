// Handles ONLY pagination UI
import styles from "../../pages/products/products.module.scss";

type Props = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

function ProductPagination({ currentPage, totalPages, onPageChange }: Props) {
  if (totalPages <= 1) return null; // Don't show if only 1 page

  return (
    <div className={`d-flex justify-content-center mt-5 ${styles.pagination}`}>
      <ul className="pagination pagination-md">
        {/* Previous Button */}
        <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
          <a className="page-link" href="#"
            onClick={(e) => { e.preventDefault(); onPageChange(currentPage - 1); }}
          >
            &laquo;
          </a>
        </li>

        {/* Page Numbers */}
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <li key={page} className={`page-item ${currentPage === page ? "active" : ""}`}>
            <a className="page-link" href="#"
              onClick={(e) => { e.preventDefault(); onPageChange(page); }}
            >
              {page}
            </a>
          </li>
        ))}

        {/* Next Button */}
        <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
          <a className="page-link" href="#"
            onClick={(e) => { e.preventDefault(); onPageChange(currentPage + 1); }}
          >
            &raquo;
          </a>
        </li>
      </ul>
    </div>
  );
}

export default ProductPagination;