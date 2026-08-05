import { api } from "@/api/api";
import type { Customer } from "../types/customer.types";
export const getCustomers = async (): Promise<Customer[]> => {
  const response = await api.get("/api/warehouse/admin/customer/list");
  return response.data;
};
