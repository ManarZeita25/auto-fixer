import { api } from "@/api/api";
import type { Category } from "../types/category";
import type { CategoryFormValues } from "../types/category";
import { endPoints } from "@/api/endpoints";
import type { PaginationParams } from "@/types/common";
export const getCategories = async ({
  pageNumber = 1,
  pageSize = 10,
  searchKey = "",
}: PaginationParams): Promise<Category[]> => {
  const response = await api.get(endPoints.category.getAll, {
    params: { pageSize, pageNumber, searchKey },
  });
  return response.data;
};
// Add new Category
export const addCategory = async (
  values: CategoryFormValues,
): Promise<void> => {
  const formData = new FormData();
  formData.append("NameAr", values.NameAr);
  formData.append("NameEn", values.NameEn);
  formData.append("Image", values.Image);

  await api.post(endPoints.category.addNew, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};
