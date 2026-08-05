import { endPoints } from "@/api/endpoints";
import { setEndPoint } from "@/api/setEndPoint";
import { api } from "@/api/api";
import type {
  Order,
  OrdersRequest,
  OrdersResponse,
} from "../types/invoices.types";

export const getInvoices = async (
  payload: OrdersRequest,
): Promise<OrdersResponse> => {
  const res = await api.post(endPoints.order.getAll, payload);
  return res.data;
};

export const getInvoicesById = async (id: number): Promise<Order> => {
  const res = await api.get<Order>(setEndPoint(endPoints.order.getById, id));
  return res.data;
};
