"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { DeleteMyNotification } from "@/features/notification/api/my-notifications/delete-my-notification";
import { queryKeys } from "@/lib/query-keys";
import { notifySuccess, notifyError, getApiErrorMessage } from "@/lib/notify";

export default function useDeleteMyNotification() {
  const queryClient = useQueryClient();
  const t = useTranslations("Notifications.delete");

  return useMutation({
    mutationFn: (id: string) => DeleteMyNotification(id),

    onSuccess: (_data, id) => {
      notifySuccess(t("success"));

      queryClient.invalidateQueries({ queryKey: queryKeys.notifications.mine });
      queryClient.removeQueries({ queryKey: queryKeys.notifications.myDetail(id) });
      queryClient.invalidateQueries({ queryKey: queryKeys.notifications.unreadCount });
    },

    onError: (error) => {
      notifyError(getApiErrorMessage(error, t("error")));
    },
  });
}
