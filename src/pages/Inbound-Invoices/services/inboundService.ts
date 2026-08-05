import { api } from "@/api/api";
import type {
  InboundResponse,
  InboundInvoiceDetail,
  Supplier,
} from "../types/inbounds";
import type { PaginationParams } from "@/types/common";
export const getInbounds = async ({
  pageNumber = 1,
  pageSize = 10,
  searchKey = "",
}: PaginationParams): Promise<InboundResponse> => {
  const response = await api.get("/api/warehouse/admin/inbounds", {
    params: { pageSize, pageNumber, searchKey },
  });
  return response.data;
};

export const getInboundById = async (
  id: number,
): Promise<InboundInvoiceDetail> => {
  const response = await api.get(`/api/warehouse/admin/inbounds/${id}`);
  return response.data;
};

export const getSuppliers = async (): Promise<Supplier[]> => {
  const response = await api.get("/api/warehouse/admin/supplier/list");
  return response.data;
};

export const createInbound = async (formData: FormData): Promise<void> => {
  await api.post("/api/warehouse/admin/Inbounds", formData);
};
