import { api } from "@/api/api";
import { setEndPoint } from "@/api/setEndPoint";
import { endPoints } from "@/api/endpoints";
import type { RequestItem, RequestResponse } from "../types/request.tpes";

export const getRequests = async ({
  pageIndex,
  searchKey,
}: {
  pageIndex: number;
  searchKey: string;
}): Promise<RequestResponse> => {
  const response = await api.get(endPoints.distributionRequest.getAll, {
    params: {
      pageNumber: pageIndex,
      pageSize: 10,
      searchKey: searchKey || undefined,
    },
  });
  return response.data;
};

export const getRequestById = async (id: number): Promise<RequestItem> => {
  const response = await api.get<RequestItem>(
    setEndPoint(endPoints.distributionRequest.getById, id),
  );
  return response.data;
};

export const assignRequest = async (id: number): Promise<void> => {
  await api.put(setEndPoint(endPoints.distributionRequest.assignRequest, id));
};

export const approveRequest = async (id: number): Promise<void> => {
  await api.post(setEndPoint(endPoints.distributionRequest.approveRequest, id));
};

export const updateRequestQuantity = async (
  id: number,
  quantity: number,
): Promise<void> => {
  await api.put(setEndPoint(endPoints.distributionRequest.updateById, id), {
    quantity,
  });
};

export const deleteRequest = async (id: number): Promise<void> => {
  await api.delete(
    setEndPoint(endPoints.distributionRequest.deleteRequest, id),
  );
};

export type CreateRequestPayload = {
  inventoryId: number;
  mainStoreHouseId: number;
  secondaryStorehouseId: number;
  quantity: number;
};

export const createRequest = async (
  payload: CreateRequestPayload,
): Promise<void> => {
  await api.post(endPoints.distributionRequest.add, payload);
};
