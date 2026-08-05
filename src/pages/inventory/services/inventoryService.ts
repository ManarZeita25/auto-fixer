import { api } from "../../../api/api";
import type {
  InventoryResponse,
  InventoryItemDetail,
  ManufacturerCompany,
  Supplier,
  Category,
  MeasurementCode,
} from "../types/inventory.types";
import type { PaginationParams } from "@/types/common";
import { endPoints } from "@/api/endpoints";
import { setEndPoint } from "@/api/setEndPoint";
export const getInventoryItems = async ({
  pageNumber = 1,
  pageSize = 10,
  searchKey = "",
}: PaginationParams): Promise<InventoryResponse> => {
  const response = await api.get(endPoints.inventory.getAll, {
    params: { searchKey, pageNumber, pageSize },
  });
  return response.data;
};

export const getInventoryItemById = async (
  id: string | number,
): Promise<InventoryItemDetail> => {
  const response = await api.get(setEndPoint(endPoints.inventory.getById, id));
  return response.data;
};
// add new inventory item
export const createInventoryItem = async (
  formData: FormData,
): Promise<void> => {
  await api.post(endPoints.inventory.addNew, formData);
};
// update inventory item
export const updateInventoryItem = async (
  id: string | number,
  formData: FormData,
): Promise<void> => {
  await api.put(setEndPoint(endPoints.inventory.updateById, id), formData);
};
//get all manufacturer companies, suppliers, categories, and measurement codes
export const getManufacturerCompanies = async (): Promise<
  ManufacturerCompany[]
> => {
  const response = await api.get(
    endPoints.manufacturer.manufacturerCompanyList,
  );
  return response.data.data ?? response.data;
};

export const getSuppliers = async (): Promise<Supplier[]> => {
  const response = await api.get(endPoints.supplier.supplierList);
  return response.data.data ?? response.data;
};

export const getCategories = async (): Promise<Category[]> => {
  const response = await api.get(endPoints.category.categoryList);
  return response.data.data ?? response.data;
};

export const getMeasurementCodes = async (): Promise<MeasurementCode[]> => {
  const response = await api.get(endPoints.measurementUnit.measurementCodeList);
  return response.data.data ?? response.data;
};
