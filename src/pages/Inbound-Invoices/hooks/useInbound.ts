import { useQuery } from "@tanstack/react-query";
import { getInbounds } from "@/pages/Inbound-Invoices/services/inboundService";
import { useTableState } from "@/hooks/useTableState";

export const useInbound = () => {
  const {
    pageIndex,
    searchKey,
    debouncedSearch,
    handleSearch,
    handlePageChange,
  } = useTableState();

  const { data, isLoading } = useQuery({
    queryKey: ["inbounds", pageIndex, debouncedSearch],
    queryFn: () =>
      getInbounds({
        pageNumber: pageIndex,
        pageSize: 10,
        searchKey: debouncedSearch,
      }),
  });

  return {
    data: data?.data ?? [],
    loading: isLoading,
    pageIndex,
    totalPages: data?.totalPages ?? 1,
    totalCount: data?.totalCount ?? 0,
    searchKey,
    handleSearch,
    handlePageChange,
  };
};
