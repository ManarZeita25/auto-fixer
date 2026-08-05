import { z } from "zod";

export const categorySchema = z.object({
  NameAr: z.string().min(1, "Name in Arabic is required"),
  NameEn: z.string().min(1, "Name in English is required"),
  Image: z.instanceof(File, { message: "Image is required" }),
});
