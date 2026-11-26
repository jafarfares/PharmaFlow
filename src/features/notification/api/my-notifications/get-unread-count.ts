import api from "@/lib/axios/client";
import type { UnreadCountResponse } from "@/features/notification/types/notification";

export async function GetUnreadNotificationCount() {
  const response = await api.get<UnreadCountResponse>(
    "/api/staff/notification/my/unread-count"
  );
  return response.data;
}
