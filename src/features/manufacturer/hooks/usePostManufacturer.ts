"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { AddManufacturer } from "@/features/manufacturer/api/post-manufacturer/post-manufacturer";
import type { CreateManufacturer } from "@/features/manufacturer/types/post-manufacturer";
import { useTranslations } from "next-intl";
import { queryKeys } from "@/lib/query-keys";
import { notifySuccess, notifyError, getApiErrorMessage } from "@/lib/notify";

export default function usePostManufacturer() {
  const t = useTranslations("ManufacturerDialog");
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateManufacturer) => AddManufacturer(data),

    onSuccess: () => {
      notifySuccess(t("created"));

      queryClient.invalidateQueries({
        queryKey: queryKeys.manufacturers.all,
      });
    },

    onError: (error) => {
      notifyError(getApiErrorMessage(error, t("createFailed")));
    },
  });
}