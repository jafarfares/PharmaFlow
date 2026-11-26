"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { DeleteSlider } from "@/features/slider/api/delete-slider/delete-slider";
import { toast } from "@/components/ui/toast";

export default function useDeleteSlider() {
  const queryClient = useQueryClient();
  const t = useTranslations("Slider.delete");

  return useMutation({
    mutationFn: (id: number) => DeleteSlider(id),

    onSuccess: () => {
      toast.add({
        type: "success",
        description: t("success"),
        priority: "high",
      });

      queryClient.invalidateQueries({ queryKey: ["sliders"] });
    },

    onError: (error) => {
      console.error("Delete Slider Error:", error);

      toast.add({
        type: "error",
        description: t("error"),
        priority: "high",
      });
    },
  });
}
