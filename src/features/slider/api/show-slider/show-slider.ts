import api from "@/lib/axios/client";
import type { Slider } from "@/features/slider/types/show-slider";

export async function ShowSlider(id: number): Promise<Slider> {
  const response = await api.get<Slider>(`/api/staff/slider/${id}`);
  return response.data;
}
