import api from "@/lib/axios/client";

export async function GetProduct(page: number = 1, perPage: number = 10) {
  const response = await api.get("/api/staff/product", {
    params: {
      page,
      per_page: perPage,
    },
  });
  return response.data;
}
