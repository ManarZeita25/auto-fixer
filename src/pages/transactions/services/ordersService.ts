import { api } from "@/api/api";
import { endPoints } from "@/api/endpoints";
import type {
  Country,
  GetOrdersParams,
  OrderListResponse,
} from "../types/orders.types";

export const getOrders = async (
  params: GetOrdersParams,
): Promise<OrderListResponse> => {
  const response = await api.post<OrderListResponse>(
    endPoints.order.getAll,
    params,
  );
  return response.data;
};

export const getCountries = async (): Promise<Country[]> => {
  const response = await api.get<Country[]>(endPoints.country.getAll, {
    params: { isActive: false },
  });
  return response.data;
};
