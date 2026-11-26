import api from "@/lib/axios/client";
import type { UpdateSliderPayload } from "@/features/slider/types/update-slider";

export async function UpdateSlider(id: number, data: UpdateSliderPayload) {
  const formData = new FormData();

  if (data.title !== undefined) {
    formData.append("title", data.title);
  }

  if (data.media) {
    formData.append("media", data.media);
  }

  if (data.media_type !== undefined) {
    formData.append("media_type", String(data.media_type));
  }

  if (data.target_audience) {
    formData.append("target_audience", data.target_audience);
  }

  if (data.start_date) {
    formData.append("start_date", data.start_date);
  }

  if (data.end_date) {
    formData.append("end_date", data.end_date);
  }

  const response = await api.patch(`/api/staff/slider/${id}`, formData);

  return response.data;
}
