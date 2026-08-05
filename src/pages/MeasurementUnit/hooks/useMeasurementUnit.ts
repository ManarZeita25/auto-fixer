import { useQuery } from "@tanstack/react-query";
import { getMeasurementUnits } from "../services/MeasurementUnitService";
import { useTableState } from "@/hooks/useTableState";

export const useMeasurementUnits = () => {
  const {
    pageIndex,
    searchKey,
    debouncedSearch,
    handleSearch,
    handlePageChange,
  } = useTableState();

  const { data, isLoading } = useQuery({
    queryKey: ["measurementUnits", pageIndex, debouncedSearch],
    queryFn: () =>
      getMeasurementUnits({
        pageNumber: pageIndex,
        pageSize: 10,
        searchKey: debouncedSearch,
      }),
  });

  return {
    data: data?.data ?? [],
    totalPages: data?.totalPages ?? 0,
    totalCount: data?.totalCount ?? 0,
    loading: isLoading,
    pageIndex,
    searchKey,
    handleSearch,
    handlePageChange,
  };
};
