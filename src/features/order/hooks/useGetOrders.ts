"use client";

import { useQuery } from "@tanstack/react-query";
import { GetOrders } from "@/features/order/api/get-orders/get-orders";
import type { OrdersFilters } from "@/features/order/types/order";
import { queryKeys } from "@/lib/query-keys";

export default function useGetOrders(filters: OrdersFilters) {
  return useQuery({
    queryKey: queryKeys.orders.list(filters),
    queryFn: () => GetOrders(filters),
    placeholderData: (previousData) => previousData,
  });
}
