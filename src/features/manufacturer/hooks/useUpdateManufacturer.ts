"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { UpdateManufacturer } from "@/features/manufacturer/api/patch-manufacturer/update-manufacturer";
import type { UpdateManufacturerPayload } from "@/features/manufacturer/types/update-manufacturer";
import { queryKeys } from "@/lib/query-keys";
import { notifySuccess, notifyError, getApiErrorMessage } from "@/lib/notify";

export default function useUpdateManufacturer(id: number) {
  const queryClient = useQueryClient();
  const t = useTranslations("Manufacturer.update");

  return useMutation({
    mutationFn: (data: UpdateManufacturerPayload) =>
      UpdateManufacturer(id, data),

    onSuccess: () => {
      notifySuccess(t("success"));

      queryClient.invalidateQueries({
        queryKey: queryKeys.manufacturers.all,
      });

      queryClient.invalidateQueries({
        queryKey: queryKeys.manufacturers.detail(id),
      });
    },

    onError: (error) => {
      notifyError(getApiErrorMessage(error, t("error")));
    },
  });
}