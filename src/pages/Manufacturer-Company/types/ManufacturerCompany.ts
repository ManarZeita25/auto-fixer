import type { manufacturerCompanySchema } from "../schemas/ManufacturerCompany";
import { z } from "zod";
export type ManufacturerCompany = {
  id: number;
  nameEn: string;
  nameAr: string;
  name: string | null;
  code: string;
  descriptionEn: string;
  descriptionAr: string;
  description: string | null;
  logo: string;
};

export type ManufacturerCompanyResponse = {
  data: ManufacturerCompany[];
  pageIndex: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
};

export type ManufacturerCompanyFormValues = z.infer<
  typeof manufacturerCompanySchema
>;
