// services/ManufacturerCompanyService.ts
import { api } from "@/api/api";
import type {
  ManufacturerCompanyFormValues,
  ManufacturerCompanyResponse,
} from "../types/ManufacturerCompany";
import type { PaginationParams } from "@/types/common";
import { endPoints } from "@/api/endpoints";

export const getManufacturerCompany = async ({
  pageNumber = 1,
  pageSize = 10,
  searchKey = "",
}: PaginationParams): Promise<ManufacturerCompanyResponse> => {
  const response = await api.get(endPoints.manufacturer.getAll, {
    params: { pageSize, pageNumber, searchKey },
  });
  return response.data;
};

// Add new Manufacturer Company
export const addManufacturerCompany = async (
  values: ManufacturerCompanyFormValues,
): Promise<void> => {
  const formData = new FormData();
  formData.append("NameAr", values.NameAr);
  formData.append("NameEn", values.NameEn);
  formData.append("Logo", values.Logo);
  formData.append("DescriptionEn", values.DescriptionEn);
  formData.append("DescriptionAr", values.DescriptionAr);
  await api.post(endPoints.manufacturer.addNew, formData);
};
