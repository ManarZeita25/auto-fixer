export type Notification = {
  id: number;
  message: string;
  read: boolean;
  createdAt: string;
};

export type NotificationState = {
  notifications: Notification[];
  fetch: () => Promise<void>;
  unreadCount: () => number;
};
