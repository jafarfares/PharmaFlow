import api from "@/lib/axios/client";

export async function DeleteMyNotification(id: string) {
  const response = await api.delete(
    `/api/staff/notification/my/${encodeURIComponent(id)}`
  );
  return response.data;
}
