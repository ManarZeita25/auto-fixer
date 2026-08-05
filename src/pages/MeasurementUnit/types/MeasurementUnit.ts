import { MeasurementUnitsSchema } from "../schemas/MeasurementUnitsSchema";
import { z } from "zod";

export type MeasurementUnitsFormValues = z.infer<typeof MeasurementUnitsSchema>;
export type MeasurementUnit = {
  id: number;
  nameEn: string;
  nameAr: string;
  name: string | null;
  code: string;
};
export type MeasurementUnitResponse = {
  data: MeasurementUnit[];
  pageIndex: number;
  pageSize: number;
  totalPages: number;
  totalCount: number;
};
