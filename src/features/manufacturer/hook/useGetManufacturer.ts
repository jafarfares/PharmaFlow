"use client";

import { useQuery } from "@tanstack/react-query";
import { GetManufacturer } from "@/features/manufacturer/api/get-manufacturer/gat-all-manufacturer";

export default function useGetManufacturer(page: number, perPage: number = 10) {
  return useQuery({
    queryKey: ["manufacturers", page, perPage],
    queryFn: () => GetManufacturer(page, perPage),
    placeholderData: (previousData) => previousData,
  });
}