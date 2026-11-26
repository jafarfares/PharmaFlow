"use client";

import { useQuery } from "@tanstack/react-query";
import { GetManufacturer } from "@/features/manufacturer/api/get-manufacturer/get-all-manufacturer";
import { queryKeys } from "@/lib/query-keys";

export default function useGetManufacturer(page: number, perPage: number = 10, search = "") {
  return useQuery({
    queryKey: queryKeys.manufacturers.list(page, perPage, search),
    queryFn: () => GetManufacturer(page, perPage, search),
    placeholderData: (previousData) => previousData,
  });
}