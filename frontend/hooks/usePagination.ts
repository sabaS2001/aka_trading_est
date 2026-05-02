// Handles ALL pagination logic
import { useState, useEffect } from "react";
import type { Product } from "../types/productData";

const ITEMS_PER_PAGE = 9;

export function usePagination(products: Product[]) {
  const [currentPage, setCurrentPage] = useState(1);

  // Reset to page 1 when products change
  useEffect(() => {
    setCurrentPage(1);
  }, [products]);

  const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE);

  const currentProducts = products.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return {
    currentPage,
    totalPages,
    currentProducts,
    handlePageChange,
  };
}