import { z } from "zod";
import { loginSchema } from "../../auth/schemas/loginSchema";
import type {
  UserGroup,
  UserPermission,
} from "@/permissions/types/permissions.types";
export type LoginData = z.infer<typeof loginSchema>;

export type LoginResponse = {
  accessToken: string;
  refreshToken: string;
  id: number;
  fullName: string;
  email: string;
};

export type User = { id: number; fullName: string; email: string };
export type AuthState = {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  permissions: UserPermission[];
  groups: UserGroup[];
  login: (data: LoginData) => Promise<void>;
  logout: () => void;
  init: () => Promise<void>;
};
