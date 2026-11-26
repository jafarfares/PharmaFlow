"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { UpdateSlider } from "@/features/slider/api/patch-slider/update-slider";
import type { UpdateSliderPayload } from "@/features/slider/types/update-slider";
import { queryKeys } from "@/lib/query-keys";
import { notifySuccess, notifyError, getApiErrorMessage } from "@/lib/notify";

export default function useUpdateSlider(id: number) {
  const queryClient = useQueryClient();
  const t = useTranslations("Slider.update");

  return useMutation({
    mutationFn: (data: UpdateSliderPayload) => UpdateSlider(id, data),

    onSuccess: () => {
      notifySuccess(t("success"));

      queryClient.invalidateQueries({ queryKey: queryKeys.sliders.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.sliders.detail(id) });
    },

    onError: (error) => {
      notifyError(getApiErrorMessage(error, t("error")));
    },
  });
}
