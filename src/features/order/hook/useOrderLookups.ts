"use client";

import { useQuery } from "@tanstack/react-query";
import {
  GetPlacedByOptions,
  GetSellerOptions,
} from "@/features/order/api/get-order-lookups/get-order-lookups";
import type { SellerType } from "@/features/order/types/order-lookups";

export function usePlacedByOptions() {
  return useQuery({
    queryKey: ["order-lookups", "placed-by"],
    queryFn: GetPlacedByOptions,
    staleTime: 5 * 60 * 1000,
  });
}

export function useSellerOptions(type: SellerType) {
  return useQuery({
    queryKey: ["order-lookups", "sellers", type],
    queryFn: () => GetSellerOptions(type),
    staleTime: 5 * 60 * 1000,
  });
}
