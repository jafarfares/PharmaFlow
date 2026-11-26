"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { AddSlider } from "@/features/slider/api/post-slider/post-slider";
import type { CreateSlider } from "@/features/slider/types/post-slider";
import { queryKeys } from "@/lib/query-keys";
import { notifySuccess, notifyError, getApiErrorMessage } from "@/lib/notify";

export default function usePostSlider() {
  const queryClient = useQueryClient();
  const t = useTranslations("Slider.create");

  return useMutation({
    mutationFn: (data: CreateSlider) => AddSlider(data),

    onSuccess: () => {
      notifySuccess(t("success"));

      queryClient.invalidateQueries({ queryKey: queryKeys.sliders.all });
    },

    onError: (error) => {
      notifyError(getApiErrorMessage(error, t("error")));
    },
  });
}
