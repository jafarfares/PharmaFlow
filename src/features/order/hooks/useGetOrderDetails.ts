"use client";

import { useQuery } from "@tanstack/react-query";
import { ShowOrder } from "@/features/order/api/show-order/show-order";
import { queryKeys } from "@/lib/query-keys";

export default function useGetOrderDetails(id: number) {
  return useQuery({
    queryKey: queryKeys.orders.detail(id),
    queryFn: () => ShowOrder(id),
    enabled: Number.isInteger(id) && id > 0,
    retry: false,
  });
}
