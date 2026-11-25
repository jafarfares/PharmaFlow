"use client";

import { useQuery } from "@tanstack/react-query";
import { GetManufacturer } from "@/features/manufacturer/api/get-manufacturer/gat-all-manufacturer";

export default function useGetManufacturer(page: number) {
  return useQuery({
    queryKey: ["manufacturers", page],
    queryFn: () => GetManufacturer(page),
    placeholderData: (previousData) => previousData,
  });
}