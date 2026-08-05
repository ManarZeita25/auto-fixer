import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { GetWarehouses } from "../services/warehouseService";
import { useTableState } from "@/hooks/useTableState";

const PAGE_SIZE = 10;

export function useWarehouses() {
  const { pageIndex, setPageIndex, searchKey, debouncedSearch, handleSearch } =
    useTableState();

  const query = useQuery({
    queryKey: ["warehouses", pageIndex, debouncedSearch],
    queryFn: () =>
      GetWarehouses({
        searchKey: debouncedSearch,
        pageNumber: pageIndex,
        pageSize: PAGE_SIZE,
        hasItems: true,
      }),
    placeholderData: keepPreviousData,
  });

  return {
    data: query.data?.data ?? [],
    totalCount: query.data?.totalCount ?? 0,
    totalPages: query.data?.totalPages ?? 0,
    isLoading: query.isLoading,
    error: query.error ? (query.error as Error).message : null,
    pageIndex,
    setPageIndex,
    handleSearch,
    searchKey,
    refetch: query.refetch,
  };
}
