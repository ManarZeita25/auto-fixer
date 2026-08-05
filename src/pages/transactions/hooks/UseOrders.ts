import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { getCountries, getOrders } from "../services/ordersService";
import type { OrderStatus } from "../types/orders.types";

const PAGE_SIZE = 10;

export function useOrders() {
  const [pageIndex, setPageIndex] = useState(1);

  const [orderNo, setOrderNo] = useState("");
  const [status, setStatus] = useState<OrderStatus | null>(null);
  const [from, setFrom] = useState<string | null>(null);
  const [to, setTo] = useState<string | null>(null);
  const [countryId, setCountryId] = useState<number | null>(null);

  const ordersQuery = useQuery({
    queryKey: ["orders", pageIndex, orderNo, status, from, to, countryId],
    queryFn: () =>
      getOrders({
        pageIndex,
        pageSize: PAGE_SIZE,
        orderNo,
        status,
        from,
        to,
        countryId,
      }),
    placeholderData: keepPreviousData,
  });

  const countriesQuery = useQuery({
    queryKey: ["countries"],
    queryFn: getCountries,
  });

  return {
    orders: ordersQuery.data?.data ?? [],
    totalPages: ordersQuery.data?.totalPages ?? 0,
    totalCount: ordersQuery.data?.totalCount ?? 0,

    isLoading: ordersQuery.isLoading,
    error: ordersQuery.error,

    countries: countriesQuery.data ?? [],

    pageIndex,
    setPageIndex,

    orderNo,
    setOrderNo,

    status,
    setStatus,

    from,
    setFrom,

    to,
    setTo,

    countryId,
    setCountryId,
  };
}
