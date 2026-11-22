import api from "@/lib/axios/client";
import type { ShowProductResponse } from "@/features/product/types/get-show-product-type";

export async function ShowProduct(
  id: number
): Promise<ShowProductResponse> {
  const response = await api.get<ShowProductResponse>(
    `/api/staff/product/${id}`
  );

  return response.data;
}