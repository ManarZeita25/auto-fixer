import { create } from "zustand";
import { persist } from "zustand/middleware";
import { loginApi } from "../../auth/services/authService";
import { useNotificationStore } from "../../notifications/store/notificationStore";
import {
  getUserPermissions,
  getUserGroups,
} from "@/permissions/services/permissionService";
import type { AuthState, User } from "../types/auth.types";
import { jwtDecode } from "jwt-decode";

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      permissions: [],
      groups: [],

      login: async (data) => {
        const result = await loginApi(data);
        const [permissions, groups] = await Promise.all([
          getUserPermissions(result.id),
          getUserGroups(result.id),
        ]);
        const user: User = {
          id: result.id,
          fullName: result.fullName,
          email: result.email,
        };
        set({
          user,
          accessToken: result.accessToken,
          refreshToken: result.refreshToken,
          permissions,
          groups,
        });
        await useNotificationStore.getState().fetch();
      },

      logout: () => {
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          permissions: [],
          groups: [],
        });
      },
      init: async () => {
        const { user, accessToken } = get();

        if (!user || !accessToken) return;
        try {
          const decoded = jwtDecode<{ exp: number }>(accessToken);
          const isExpired = decoded.exp * 1000 < Date.now();
          if (isExpired) {
            // log out→Token expired
            get().logout();
            return;
          }
          // Token is still valid
          await useNotificationStore.getState().fetch();
        } catch {
          get().logout();
        }
      },
    }),
    {
      name: "auth-storage", // key in localStorage
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        permissions: state.permissions,
        groups: state.groups,
      }),
    },
  ),
);
