import { api } from "../../../api/api";
import type {
  WarehouseListResponse,
  GetWarehousesParams,
} from "../types/warehouse.types";
export const GetWarehouses = async (
  params: GetWarehousesParams,
): Promise<WarehouseListResponse> => {
  const response = await api.get<WarehouseListResponse>(
    `/api/warehouse/admin/storehouse`,
    { params },
  );
  return response.data;
};
