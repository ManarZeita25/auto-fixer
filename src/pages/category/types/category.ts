import { categorySchema } from "../schemas/Categoryschema";
import { z } from "zod";

export type CategoryFormValues = z.infer<typeof categorySchema>;

export type Category = {
  id: number;
  nameAr: string;
  nameEn: string;
  name: string | null;
  image: File;
  code: string;
  isDeleted: boolean;
};
