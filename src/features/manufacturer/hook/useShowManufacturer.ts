"use client";

import { useQuery } from "@tanstack/react-query";
import { ShowManufacturer } from "@/features/manufacturer/api/show-manufacturer/show-manufacturer";

export default function useShowManufacturer(id: number) {
  return useQuery({
    queryKey: ["manufacturer", id],
    queryFn: () => ShowManufacturer(id),
    enabled: id > 0,
  });
}