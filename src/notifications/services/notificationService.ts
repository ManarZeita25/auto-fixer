import { api } from "@/api/api";
import type { Notification } from "../types/notification.types";
import { endPoints } from "@/api/endpoints";

export const fetchNotifications = async (): Promise<Notification[]> => {
  const { data } = await api.get<Notification[]>(
    endPoints.getNotificationsList,
  );

  return data;
};
