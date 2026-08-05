import { useState } from "react";
export const usePagination = () => {
  const [pageIndex, setPageIndex] = useState(1);

  const handlePageChange = (page: number) => {
    setPageIndex(page);
  };

  const resetPage = () => setPageIndex(1);

  return { pageIndex, setPageIndex, handlePageChange, resetPage };
};
