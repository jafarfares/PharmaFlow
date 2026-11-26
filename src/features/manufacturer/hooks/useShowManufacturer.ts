"use client";

import { useQuery } from "@tanstack/react-query";
import { ShowManufacturer } from "@/features/manufacturer/api/show-manufacturer/show-manufacturer";
import { queryKeys } from "@/lib/query-keys";

export default function useShowManufacturer(id: number) {
  return useQuery({
    queryKey: queryKeys.manufacturers.detail(id),
    queryFn: () => ShowManufacturer(id),
    enabled: id > 0,
  });
}