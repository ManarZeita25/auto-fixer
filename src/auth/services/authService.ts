import { api } from "@/api/api";
import { apiRequest } from "@/api/apiRequest";
import { endPoints } from "@/api/endpoints";
import type { LoginData, LoginResponse } from "../types/auth.types";

export const loginApi = (data: LoginData): Promise<LoginResponse> =>
  apiRequest(
    () => api.post<LoginResponse>(endPoints.auth.login, data),
    "Login failed",
  );
