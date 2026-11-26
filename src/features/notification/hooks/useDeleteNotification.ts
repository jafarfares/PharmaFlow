"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { DeleteNotification } from "@/features/notification/api/delete-notification/delete-notification";
import { queryKeys } from "@/lib/query-keys";
import { notifySuccess, notifyError, getApiErrorMessage } from "@/lib/notify";

export default function useDeleteNotification() {
  const queryClient = useQueryClient();
  const t = useTranslations("Notifications.delete");

  return useMutation({
    mutationFn: (id: number) => DeleteNotification(id),

    onSuccess: () => {
      notifySuccess(t("success"));

      queryClient.invalidateQueries({ queryKey: queryKeys.notifications.all });
    },

    onError: (error) => {
      notifyError(getApiErrorMessage(error, t("error")));
    },
  });
}
