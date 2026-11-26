"use client";

import { useQuery } from "@tanstack/react-query";
import { GetSliders } from "@/features/slider/api/get-sliders/get-sliders";
import { queryKeys } from "@/lib/query-keys";

export default function useGetSliders(
  page: number,
  perPage: number = 10,
  filters: { is_active?: number; status?: number } = {}
) {
  return useQuery({
    queryKey: queryKeys.sliders.list(page, perPage, filters),
    queryFn: () => GetSliders(page, perPage, filters),
    placeholderData: (previousData) => previousData,
  });
}
