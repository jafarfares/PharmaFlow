import api from "@/lib/axios/client";
import type { Order } from "@/features/order/types/order";

export async function ShowOrder(id: number): Promise<Order> {
  const response = await api.get<Order>(`/api/staff/order/${id}`);
  return response.data;
}
