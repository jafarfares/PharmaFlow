"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { MarkAllNotificationsAsRead } from "@/features/notification/api/my-notifications/mark-all-as-read";
import { UNREAD_COUNT_QUERY_KEY } from "@/features/notification/hook/useGetUnreadNotificationCount";
import { toast } from "@/components/ui/toast";

export default function useMarkAllNotificationsAsRead() {
  const queryClient = useQueryClient();
  const t = useTranslations("Notifications.markAllRead");

  return useMutation({
    mutationFn: MarkAllNotificationsAsRead,

    onSuccess: () => {
      toast.add({
        type: "success",
        description: t("success"),
        priority: "high",
      });

      queryClient.invalidateQueries({ queryKey: ["my-notifications"] });
      queryClient.invalidateQueries({ queryKey: ["my-notification"] });
      queryClient.invalidateQueries({ queryKey: UNREAD_COUNT_QUERY_KEY });
    },

    onError: (error) => {
      console.error("Mark All Notifications As Read Error:", error);

      toast.add({
        type: "error",
        description: t("error"),
        priority: "high",
      });
    },
  });
}
