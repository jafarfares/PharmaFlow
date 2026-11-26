import api from "@/lib/axios/client";

export async function MarkNotificationAsRead(id: string) {
  const response = await api.post(
    `/api/staff/notification/my/${encodeURIComponent(id)}/read`
  );
  return response.data;
}
