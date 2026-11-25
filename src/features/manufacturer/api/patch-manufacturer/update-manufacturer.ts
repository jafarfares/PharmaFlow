import api from "@/lib/axios/client";
import type { UpdateManufacturerPayload } from "@/features/manufacturer/types/update-manufacturer";

export async function UpdateManufacturer(
  id: number,
  data: UpdateManufacturerPayload
) {
  const formData = new FormData();

  if (data.name !== undefined) {
    formData.append("name", data.name);
  }

  if (data.country !== undefined) {
    formData.append("country", data.country);
  }

  if (data.path) {
    formData.append("path", data.path);
  }

  const response = await api.patch(
    `/api/staff/manufacturer/${id}`,
    formData
  );

  return response.data;
}