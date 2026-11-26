"use client";

import { useQuery } from "@tanstack/react-query";
import { GetOrders } from "@/features/order/api/get-orders/get-orders";
import type { OrdersFilters } from "@/features/order/types/order";

export default function useGetOrders(filters: OrdersFilters) {
  return useQuery({
    queryKey: ["orders", filters],
    queryFn: () => GetOrders(filters),
    placeholderData: (previousData) => previousData,
  });
}
