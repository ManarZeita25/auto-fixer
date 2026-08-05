import { api } from "@/api/api";
import type { InvoiceSummaryResponse } from "../types/report.types";
export const getCompanyInvoicesSummary = async (params: {
  startDate: string;
  endDate: string;
  pageSize: number;
  pageNumber: number;
}): Promise<InvoiceSummaryResponse> => {
  const response = await api.get(
    "/api/warehouse/financial/reports/Company/invoices/summary",
    { params },
  );
  return response.data;
};

export const downloadCompanyInvoicesSummary = async (params: {
  startDate: string;
  endDate: string;
  pageSize: number;
  pageNumber: number;
}): Promise<Blob> => {
  const response = await api.get(
    "/api/warehouse/financial/reports/Company/invoices/summary/excel",
    {
      params,
      responseType: "blob",
    },
  );
  return response.data;
};
