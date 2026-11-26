import api from "@/lib/axios/client";
import type { Governorate } from "@/features/governorate/types/show-governorate";

export async function ShowGovernorate(id: number): Promise<Governorate> {
  const response = await api.get<Governorate>(`/api/staff/governorate/${id}`);
  return response.data;
}
