import api from "@/lib/axios/client";
import type { MarkAllReadResponse } from "@/features/notification/types/notification";

export async function MarkAllNotificationsAsRead() {
  const response = await api.post<MarkAllReadResponse>(
    "/api/staff/notification/my/read-all"
  );
  return response.data;
}
