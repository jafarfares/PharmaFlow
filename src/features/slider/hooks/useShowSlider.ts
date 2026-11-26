"use client";

import { useQuery } from "@tanstack/react-query";
import { ShowSlider } from "@/features/slider/api/show-slider/show-slider";
import { queryKeys } from "@/lib/query-keys";

export default function useShowSlider(id: number) {
  return useQuery({
    queryKey: queryKeys.sliders.detail(id),
    queryFn: () => ShowSlider(id),
    enabled: id > 0,
  });
}
