import { useQuery } from "@tanstack/react-query";
import { getVouchers } from "./../services/VoucherService";
import { useTableState } from "@/hooks/useTableState";

export const useVouchers = () => {
  const { pageIndex, handlePageChange } = useTableState();

  const { data, isLoading } = useQuery({
    queryKey: ["vouchers", pageIndex],
    queryFn: () =>
      getVouchers({
        pageNumber: pageIndex,
        pageSize: 10,
      }),
  });
  return {
    data: data?.data ?? [],
    loading: isLoading,
    pageIndex,
    totalPages: data?.totalPages ?? 1,
    totalCount: data?.totalCount ?? 0,
    handlePageChange,
  };
};
