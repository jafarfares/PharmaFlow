"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { CreateNotification } from "@/features/notification/api/create-notification/create-notification";
import { queryKeys } from "@/lib/query-keys";
import { getApiErrorMessage, notifyError, notifySuccess } from "@/lib/notify";

export default function useCreateNotification() {
  const queryClient = useQueryClient();
  const t = useTranslations("Notifications.create");

  return useMutation({
    mutationFn: CreateNotification,

    onSuccess: () => {
      notifySuccess(t("success"));
      queryClient.invalidateQueries({ queryKey: queryKeys.notifications.all });
    },

    onError: (error) => {
      notifyError(getApiErrorMessage(error, t("error")));
    },
  });
}
