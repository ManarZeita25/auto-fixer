import { usePagination } from "@/hooks/usePagination";
import { useSearch } from "./useSearch";
export const useTableState = () => {
  const pagination = usePagination();
  const search = useSearch();

  const handleSearch = (value: string) => {
    search.handleSearch(value);
    pagination.resetPage();
  };

  return {
    ...pagination,
    ...search,
    handleSearch,
  };
};
