import api from "@/lib/axios/client";

interface CreateCategoryPayload {
  name: string;
  path: File;
}

export async function CreateCategories(payload: CreateCategoryPayload) {
  const formData = new FormData();

  formData.append("name", payload.name);
  formData.append("path", payload.path);

  const response = await api.post(
    "/api/staff/category",
    formData,
    {
      headers: { "Content-Type": "multipart/form-data" },
      transformRequest: [(data) => data],
    }
  );

  return response.data;
}