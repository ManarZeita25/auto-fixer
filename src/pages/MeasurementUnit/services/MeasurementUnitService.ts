import { api } from "@/api/api";
import { endPoints } from "@/api/endpoints";
import type {
  MeasurementUnitResponse,
  MeasurementUnitsFormValues,
} from "../types/MeasurementUnit";
import type { PaginationParams } from "@/types/common";

export const getMeasurementUnits = async ({
  pageNumber = 1,
  pageSize = 10,
  searchKey = "",
}: PaginationParams): Promise<MeasurementUnitResponse> => {
  const response = await api.get(endPoints.measurementUnit.getAll, {
    params: { pageSize, pageNumber, searchKey },
  });
  return response.data;
};

// Add new MeasurementUnit
export const addMeasurementUnits = async (
  values: MeasurementUnitsFormValues,
): Promise<void> => {
  const payload = {
    NameAr: values.nameAr,
    NameEn: values.nameEn,
  };

  await api.post(endPoints.measurementUnit.addNew, payload);
};
