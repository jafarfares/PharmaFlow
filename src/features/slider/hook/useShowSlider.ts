"use client";

import { useQuery } from "@tanstack/react-query";
import { ShowSlider } from "@/features/slider/api/show-slider/show-slider";

export default function useShowSlider(id: number) {
  return useQuery({
    queryKey: ["slider", id],
    queryFn: () => ShowSlider(id),
    enabled: id > 0,
  });
}
