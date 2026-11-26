"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { MarkAllNotificationsAsRead } from "@/features/notification/api/my-notifications/mark-all-as-read";
import { queryKeys } from "@/lib/query-keys";
import { notifySuccess, notifyError, getApiErrorMessage } from "@/lib/notify";

export default function useMarkAllNotificationsAsRead() {
  const queryClient = useQueryClient();
  const t = useTranslations("Notifications.markAllRead");

  return useMutation({
    mutationFn: MarkAllNotificationsAsRead,

    onSuccess: () => {
      notifySuccess(t("success"));

      queryClient.invalidateQueries({ queryKey: queryKeys.notifications.mine });
      queryClient.invalidateQueries({ queryKey: queryKeys.notifications.myDetailAll });
      queryClient.invalidateQueries({ queryKey: queryKeys.notifications.unreadCount });
    },

    onError: (error) => {
      notifyError(getApiErrorMessage(error, t("error")));
    },
  });
}
