import { z } from "zod";

export const manufacturerCompanySchema = z.object({
  NameAr: z.string().min(1, "Name in Arabic is required"),
  NameEn: z.string().min(1, "Name in English is required"),
  Logo: z.instanceof(File, { message: "Logo is required" }),
  DescriptionEn: z.string().min(1, "Description in English is required"),
  DescriptionAr: z.string().min(1, "Description in Arabic is required"),
});
