"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { UpdateSlider } from "@/features/slider/api/patch-slider/update-slider";
import type { UpdateSliderPayload } from "@/features/slider/types/update-slider";
import { toast } from "@/components/ui/toast";

export default function useUpdateSlider(id: number) {
  const queryClient = useQueryClient();
  const t = useTranslations("Slider.update");

  return useMutation({
    mutationFn: (data: UpdateSliderPayload) => UpdateSlider(id, data),

    onSuccess: () => {
      toast.add({
        type: "success",
        description: t("success"),
        priority: "high",
      });

      queryClient.invalidateQueries({ queryKey: ["sliders"] });
      queryClient.invalidateQueries({ queryKey: ["slider", id] });
    },

    onError: (error) => {
      console.error("Update Slider Error:", error);

      toast.add({
        type: "error",
        description: t("error"),
        priority: "high",
      });
    },
  });
}
