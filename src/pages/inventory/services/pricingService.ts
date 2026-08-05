import { api } from "../../../api/api";
import type { ItemPricing } from "../types/pricing.types";
export const getItemPricing = async (
  id: string | number,
): Promise<ItemPricing> => {
  const response = await api.get(
    `/api/warehouse/admin/InventoryItem/pricing/${id}`,
  );
  return response.data;
};

export const updateItemPricing = async (
  id: string | number,
  data: { sellPrice: number; minimumPrice: number; discountedPrice: number },
): Promise<void> => {
  await api.post(`/api/warehouse/admin/InventoryItem/pricing/${id}`, data);
};
