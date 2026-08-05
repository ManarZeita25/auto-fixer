import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { getInventoryItems } from "../services/inventoryService";
import type { InventoryResponse } from "../../inventory/types/inventory.types";
import { useTableState } from "@/hooks/useTableState";

export function useInventory() {
  const [stockStatus, setStockStatus] = useState("all");
  const {
    pageIndex,
    searchKey,
    debouncedSearch,
    handleSearch,
    handlePageChange,
  } = useTableState();

  const { data, isLoading } = useQuery<InventoryResponse>({
    queryKey: ["inventory", pageIndex, debouncedSearch, stockStatus],
    queryFn: () =>
      getInventoryItems({
        pageNumber: pageIndex,
        pageSize: 10,
        searchKey: debouncedSearch,
      }),
  });

  const filteredData = useMemo(() => {
    const items = data?.data ?? [];
    if (stockStatus === "in_stock") return items.filter((i) => i.stock > 0);
    if (stockStatus === "out_of_stock")
      return items.filter((i) => i.stock === 0);
    return items;
  }, [data, stockStatus]);

  const handleStockStatusChange = (value: string) => {
    setStockStatus(value);
  };

  return {
    data: filteredData,
    loading: isLoading,
    pageIndex,
    totalPages: data?.totalPages ?? 1,
    totalCount: data?.totalCount ?? 0,
    searchKey,
    stockStatus,
    handleSearch,
    handlePageChange,
    handleStockStatusChange,
  };
}
