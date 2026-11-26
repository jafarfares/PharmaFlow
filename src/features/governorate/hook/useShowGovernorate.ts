"use client";

import { useQuery } from "@tanstack/react-query";
import { ShowGovernorate } from "@/features/governorate/api/show-governorate/show-governorate";

export default function useShowGovernorate(id: number) {
  return useQuery({
    queryKey: ["governorate", id],
    queryFn: () => ShowGovernorate(id),
    enabled: id > 0,
  });
}
