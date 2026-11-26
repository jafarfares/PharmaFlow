import api from "@/lib/axios/client";
import type { NotificationsResponse } from "@/features/notification/types/notification";

export async function GetNotifications(page: number = 1, perPage: number = 10) {
  const response = await api.get<NotificationsResponse>(
    `/api/staff/notification?page=${page}&per_page=${perPage}`
  );
  return response.data;
}
