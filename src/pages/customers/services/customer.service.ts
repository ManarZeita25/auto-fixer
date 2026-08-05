import type { CustomersResponse } from "../types/customers.type";
import type { PaginationParams } from "@/types/common";
import { api } from "@/api/api";
import { endPoints } from "@/api/endpoints";

export const getCustomers = async ({
  pageNumber = 1,
  pageSize = 10,
  searchKey = "",
}: PaginationParams): Promise<CustomersResponse> => {
  const response = await api.get(endPoints.customer.getAll, {
    params: { pageNumber, pageSize, searchKey },
  });
  return response.data;
};
