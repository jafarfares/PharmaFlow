"use client";

import { useQuery } from "@tanstack/react-query";
import { GetGovernorates } from "@/features/governorate/api/get-governorates/get-governorates";

export default function useGetGovernorates(page: number, perPage: number = 10) {
  return useQuery({
    queryKey: ["governorates", page, perPage],
    queryFn: () => GetGovernorates(page, perPage),
    placeholderData: (previousData) => previousData,
  });
}
