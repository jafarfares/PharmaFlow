import api from "@/lib/axios/client";

export async function DeleteOrder(id: number) {
  const response = await api.delete<{ message: string }>(`/api/staff/order/${id}`);
  return response.data;
}
