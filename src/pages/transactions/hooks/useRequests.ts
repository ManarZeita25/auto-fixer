import { useQuery } from "@tanstack/react-query";
import { getRequests } from "../services/requestsService";
import { useTableState } from "@/hooks/useTableState";

export const useRequests = () => {
  const {
    pageIndex,
    searchKey,
    debouncedSearch,
    handleSearch,
    handlePageChange,
  } = useTableState();

  const { data, isLoading } = useQuery({
    queryKey: ["requests", pageIndex, debouncedSearch],
    queryFn: () => getRequests({ pageIndex, searchKey: debouncedSearch }),
    refetchInterval: 5000,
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
