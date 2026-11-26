
"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import UpdateCategories from "@/features/categories/api/patch-categories/update-categories";
import type { updateCategories } from "@/features/categories/types/update-categories-type";
import { useTranslations } from "next-intl";
import { queryKeys } from "@/lib/query-keys";
import { getApiErrorMessage, notifySuccess, notifyError } from "@/lib/notify";

export default function useUpdateCategories() {
  const t = useTranslations("CategoryDialogs");
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data: updateCategories;
    }) => UpdateCategories(id, data),

    onSuccess: () => {
        notifySuccess(t("updated"));
      queryClient.invalidateQueries({
        queryKey: queryKeys.categories.all,
      });
    },

    onError: (error) => {
      notifyError(getApiErrorMessage(error, t("updateFailed")));
    },
    
  });
}
