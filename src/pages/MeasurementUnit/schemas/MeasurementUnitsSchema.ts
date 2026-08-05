import { z } from "zod";

export const MeasurementUnitsSchema = z.object({
  nameEn: z.string().min(1, "Name is required"),
  nameAr: z.string().min(1, "Arabic name is required"),
});
