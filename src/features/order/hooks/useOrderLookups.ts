"use client";

import { useQuery } from "@tanstack/react-query";
import {
  GetPlacedByOptions,
  GetSellerOptions,
} from "@/features/order/api/get-order-lookups/get-order-lookups";
import type { SellerType } from "@/features/order/types/order-lookups";
import { queryKeys } from "@/lib/query-keys";

export function usePlacedByOptions() {
  return useQuery({
    queryKey: queryKeys.orders.lookupsPlacedBy,
    queryFn: GetPlacedByOptions,
    staleTime: 5 * 60 * 1000,
  });
}

export function useSellerOptions(type: SellerType) {
  return useQuery({
    queryKey: queryKeys.orders.lookupsSellers(type),
    queryFn: () => GetSellerOptions(type),
    staleTime: 5 * 60 * 1000,
  });
}
