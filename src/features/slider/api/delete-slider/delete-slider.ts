import api from "@/lib/axios/client";

export async function DeleteSlider(id: number) {
  const response = await api.delete(`/api/staff/slider/${id}`);
  return response.data;
}
