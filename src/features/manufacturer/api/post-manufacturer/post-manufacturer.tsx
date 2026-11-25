import api from "@/lib/axios/client";
import type { CreateManufacturer } from "@/features/manufacturer/types/post-manufacturer";

export async function AddManufacturer(data: CreateManufacturer) {
  const formData = new FormData();

  formData.append("name", data.name);
  formData.append("country", data.country);
  formData.append("path", data.path);

  const response = await api.post(
    "/api/staff/manufacturer",
    formData,
    {
      headers: { "Content-Type": "multipart/form-data" },
      transformRequest: [(body) => body],
    }
  );

  return response.data;
}
