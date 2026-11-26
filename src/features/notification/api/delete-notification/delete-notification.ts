import api from "@/lib/axios/client";

export async function DeleteNotification(id: number) {
  const response = await api.delete(`/api/staff/notification/${id}`);
  return response.data;
}
