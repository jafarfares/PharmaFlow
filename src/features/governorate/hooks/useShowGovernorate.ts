"use client";

import { useQuery } from "@tanstack/react-query";
import { ShowGovernorate } from "@/features/governorate/api/show-governorate/show-governorate";
import { queryKeys } from "@/lib/query-keys";

export default function useShowGovernorate(id: number) {
  return useQuery({
    queryKey: queryKeys.governorates.detail(id),
    queryFn: () => ShowGovernorate(id),
    enabled: id > 0,
  });
}
