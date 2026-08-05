import { useQuery } from "@tanstack/react-query";
import { getCategories } from "@/pages/category/services/categoryService";
import { useTableState } from "@/hooks/useTableState";
export const useCategories = () => {
  const {
    pageIndex,
    searchKey,
    debouncedSearch,
    handleSearch,
    handlePageChange,
  } = useTableState();
  const { data, isLoading } = useQuery({
    queryKey: ["categories", pageIndex, debouncedSearch],
    queryFn: () =>
      getCategories({
        pageNumber: pageIndex,
        pageSize: 10,
        searchKey: debouncedSearch,
      }),
  });
  const hasNextPage = (data?.length ?? 0) === 10;
  return {
    data: data ?? [],
    loading: isLoading,
    pageIndex,
    searchKey,
    hasNextPage,
    handleSearch,
    handlePageChange,
  };
};
