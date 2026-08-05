import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getInvoices } from "../services/invoicesService";
import type { OrderStatus } from "../types/invoices.types";
import { useTableState } from "@/hooks/useTableState";

export const useInvoices = () => {
  const { pageIndex, setPageIndex, searchKey, debouncedSearch, handleSearch } =
    useTableState();
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "">("");

  const { data, isLoading, error } = useQuery({
    queryKey: ["invoices", pageIndex, debouncedSearch, statusFilter],
    queryFn: () =>
      getInvoices({
        pageNumber: pageIndex,
        pageSize: 10,
        searchKey: debouncedSearch || undefined,
        status: statusFilter !== "" ? statusFilter : undefined,
      }),
  });

  const handleStatusChange = (value: OrderStatus | "") => {
    setStatusFilter(value);
    setPageIndex(1);
  };

  return {
    orders: data?.data ?? [],
    totalPages: data?.totalPages ?? 1,
    totalCount: data?.totalCount ?? 0,
    isLoading,
    error: error ? (error as Error).message : null,
    pageIndex,
    setPageIndex,
    searchKey,
    statusFilter,
    handleSearch,
    handleStatusChange,
  };
};
