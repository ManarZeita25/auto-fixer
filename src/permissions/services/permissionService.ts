import { api } from "@/api/api";
import { endPoints } from "@/api/endpoints";
import { setEndPoint } from "@/api/setEndPoint";
import { apiRequest } from "@/api/apiRequest";
import type { UserPermission, UserGroup } from "../types/permissions.types";

export const getUserPermissions = async (
  userId: number,
): Promise<UserPermission[]> => {
  return apiRequest(
    () =>
      api.get(setEndPoint(endPoints.permissions.getUserPermissions, userId)),
    "Failed to fetch user permissions",
  );
};

export const getUserGroups = async (userId: number): Promise<UserGroup[]> => {
  return apiRequest(
    () => api.get(setEndPoint(endPoints.permissions.getUserGroups, userId)),
    "Failed to fetch user groups",
  );
};
