import api from "@/lib/axios/client";
import type { UpdateProductVariables } from "@/features/product/types/update-product-type";

export async function UpdateProduct({ id, data }: UpdateProductVariables) {
  const response = await api.patch(`/api/staff/product/${id}`, data);
  return response.data;
}
