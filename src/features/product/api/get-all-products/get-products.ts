import api from "@/lib/axios/client";

export async function GetProduct(page: number = 1) {
  const response = await api.get("/api/staff/product", {
    params: {
      page,
    },
  });
  return response.data;
}
