import api from "@/lib/axios/client";
import type { OrdersFilters, OrdersResponse } from "@/features/order/types/order";

export async function GetOrders(filters: OrdersFilters = {}) {
  const response = await api.get<OrdersResponse>("/api/staff/order", {
    params: filters,
  });
  return response.data;
}
