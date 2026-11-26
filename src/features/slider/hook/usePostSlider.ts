"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { AddSlider } from "@/features/slider/api/post-slider/post-slider";
import type { CreateSlider } from "@/features/slider/types/post-slider";
import { toast } from "@/components/ui/toast";

export default function usePostSlider() {
  const queryClient = useQueryClient();
  const t = useTranslations("Slider.create");

  return useMutation({
    mutationFn: (data: CreateSlider) => AddSlider(data),

    onSuccess: () => {
      toast.add({
        type: "success",
        description: t("success"),
        priority: "high",
      });

      queryClient.invalidateQueries({ queryKey: ["sliders"] });
    },

    onError: (error) => {
      console.error("Create Slider Error:", error);

      toast.add({
        type: "error",
        description: t("error"),
        priority: "high",
      });
    },
  });
}
