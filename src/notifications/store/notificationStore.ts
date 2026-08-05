import { create } from "zustand";
import { fetchNotifications } from "../services/notificationService";
import type { NotificationState } from "../types/notification.types";

export const useNotificationStore = create<NotificationState>((set, get) => ({
  notifications: [],

  fetch: async () => {
    const notifications = await fetchNotifications();
    set({ notifications });
  },

  unreadCount: () => get().notifications.filter((n) => !n.read).length,
}));
