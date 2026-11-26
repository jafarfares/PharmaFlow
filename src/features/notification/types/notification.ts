export interface PaginationLinks {
  first: string | null;
  last: string | null;
  prev: string | null;
  next: string | null;
}

export interface PaginationMeta {
  current_page: number;
  from: number | null;
  last_page: number;
  path: string | null;
  per_page: number;
  to: number | null;
  total: number;
}

/* ---------- General staff notifications: /api/staff/notification ---------- */

export type NotificationSenderRole =
  | "system"
  | "staff"
  | "supplier"
  | "warehouse"
  | "pharmacy";

export type NotificationBroadcastTo =
  | "suppliers"
  | "warehouses"
  | "pharmacies"
  | "staff"
  | "all";

export type NotificationStatus = "pending" | "sent" | "failed";

export interface Notification {
  id: number;
  title: string;
  body: string | null;
  type: string;
  data: unknown[] | null;
  sender_role: NotificationSenderRole;
  sender_type: string | null;
  sender_id: number | null;
  is_broadcast: boolean;
  broadcast_to: NotificationBroadcastTo | null;
  status: NotificationStatus;
  provider: string;
  receivers_count?: number;
  sent_at: string | null;
  created_at: string | null;
  updated_at: string | null;
}

export interface CreateNotificationPayload {
  title: string;
  body: string;
  type: string;
  data?: string[];
  is_broadcast: boolean;
  broadcast_to?: NotificationBroadcastTo;
  user_ids?: number[];
}

export interface CreateNotificationResponse {
  message?: string;
  data?: Notification;
}

export interface NotificationsResponse {
  data: Notification[];
  links: PaginationLinks;
  meta: PaginationMeta;
}

/* ---------- Current staff notifications: /api/staff/notification/my ---------- */

export interface MyNotification {
  id: string;
  title: string;
  body: string;
  type: string;
  data: unknown;
  is_read: boolean;
  read_at: string | null;
  created_at: string;
}

export interface MyNotificationsResponse {
  data: MyNotification[];
  links: PaginationLinks;
  meta: PaginationMeta;
}

export interface UnreadCountResponse {
  unread_count: number;
}

export interface MarkAllReadResponse {
  message: string;
  marked: number;
}
