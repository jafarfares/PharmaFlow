"use client";

import { useQuery } from "@tanstack/react-query";
import { GetGovernorates } from "@/features/governorate/api/get-governorates/get-governorates";
import { queryKeys } from "@/lib/query-keys";

export default function useGetGovernorates(page: number, perPage: number = 10) {
  return useQuery({
    queryKey: queryKeys.governorates.list(page, perPage),
    queryFn: () => GetGovernorates(page, perPage),
    placeholderData: (previousData) => previousData,
  });
}
