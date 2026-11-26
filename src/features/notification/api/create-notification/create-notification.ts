import api from "@/lib/axios/client";
import type {
  CreateNotificationPayload,
  CreateNotificationResponse,
} from "@/features/notification/types/notification";

export async function CreateNotification(payload: CreateNotificationPayload) {
  const response = await api.post<CreateNotificationResponse>(
    "/api/staff/notification",
    payload
  );
  return response.data;
}
