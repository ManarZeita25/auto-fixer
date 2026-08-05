import { useQuery } from "@tanstack/react-query";
import { getCustomers } from "../services/customer.service";
import { useTableState } from "@/hooks/useTableState";

export const useCustomers = () => {
  const {
    pageIndex,
    searchKey,
    debouncedSearch,
    handleSearch,
    handlePageChange,
  } = useTableState();

  const { data, isLoading } = useQuery({
    queryKey: ["customers", pageIndex, debouncedSearch],
    queryFn: () =>
      getCustomers({
        pageNumber: pageIndex,
        pageSize: 10,
        searchKey: debouncedSearch,
      }),
  });

  return {
    data: data?.data ?? [],
    loading: isLoading,
    pageIndex,
    searchKey,
    handleSearch,
    handlePageChange,
    totalPages: data?.totalPages ?? 0,
    totalCount: data?.totalCount ?? 0,
  };
};
