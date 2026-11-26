import api from "@/lib/axios/client";
import type { CreateOrderPayload } from "@/features/order/types/create-order";

export async function CreateOrder(data: CreateOrderPayload) {
  const response = await api.post<{ message: string }>("/api/staff/order", data);
  return response.data;
}
