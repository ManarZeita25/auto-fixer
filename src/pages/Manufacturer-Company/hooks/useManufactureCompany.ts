import { useQuery } from "@tanstack/react-query";
import { getManufacturerCompany } from "../services/ManufacturerCompanyService";
import { useTableState } from "@/hooks/useTableState";

export const useManufactureCompany = () => {
  const {
    pageIndex,
    searchKey,
    debouncedSearch,
    handleSearch,
    handlePageChange,
  } = useTableState();

  const { data, isLoading } = useQuery({
    queryKey: ["manufacturer-company", pageIndex, debouncedSearch],
    queryFn: () =>
      getManufacturerCompany({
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
    handlePageChange,
    handleSearch,
    searchKey,
  };
};
