import api from "@/lib/axios/client";
import type { CreateSlider } from "@/features/slider/types/post-slider";

export async function AddSlider(data: CreateSlider) {
  const formData = new FormData();

  if (data.title) {
    formData.append("title", data.title);
  }

  formData.append("media", data.media);
  formData.append("media_type", String(data.media_type));

  if (data.target_audience) {
    formData.append("target_audience", data.target_audience);
  }

  formData.append("start_date", data.start_date);
  formData.append("end_date", data.end_date);

  const response = await api.post("/api/staff/slider", formData, {
    headers: { "Content-Type": "multipart/form-data" },
    transformRequest: [(body) => body],
  });

  return response.data;
}
