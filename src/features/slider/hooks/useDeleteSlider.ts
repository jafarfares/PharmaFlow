"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { DeleteSlider } from "@/features/slider/api/delete-slider/delete-slider";
import { queryKeys } from "@/lib/query-keys";
import { notifySuccess, notifyError, getApiErrorMessage } from "@/lib/notify";

export default function useDeleteSlider() {
  const queryClient = useQueryClient();
  const t = useTranslations("Slider.delete");

  return useMutation({
    mutationFn: (id: number) => DeleteSlider(id),

    onSuccess: () => {
      notifySuccess(t("success"));

      queryClient.invalidateQueries({ queryKey: queryKeys.sliders.all });
    },

    onError: (error) => {
      notifyError(getApiErrorMessage(error, t("error")));
    },
  });
}
