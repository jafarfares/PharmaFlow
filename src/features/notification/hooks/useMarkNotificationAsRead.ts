"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { MarkNotificationAsRead } from "@/features/notification/api/my-notifications/mark-as-read";
import { queryKeys } from "@/lib/query-keys";
import { notifySuccess, notifyError, getApiErrorMessage } from "@/lib/notify";

export default function useMarkNotificationAsRead() {
  const queryClient = useQueryClient();
  const t = useTranslations("Notifications.markRead");

  return useMutation({
    mutationFn: (id: string) => MarkNotificationAsRead(id),

    onSuccess: (_data, id) => {
      notifySuccess(t("success"));

      queryClient.invalidateQueries({ queryKey: queryKeys.notifications.mine });
      queryClient.invalidateQueries({ queryKey: queryKeys.notifications.myDetail(id) });
      queryClient.invalidateQueries({ queryKey: queryKeys.notifications.unreadCount });
    },

    onError: (error) => {
      notifyError(getApiErrorMessage(error, t("error")));
    },
  });
}
