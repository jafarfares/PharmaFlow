import api from "@/lib/axios/client";
import type { MyNotificationsResponse } from "@/features/notification/types/notification";

export async function GetMyNotifications(page: number = 1, perPage: number = 10) {
  const response = await api.get<MyNotificationsResponse>(
    `/api/staff/notification/my?page=${page}&per_page=${perPage}`
  );
  return response.data;
}
