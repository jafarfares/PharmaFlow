"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { MarkNotificationAsRead } from "@/features/notification/api/my-notifications/mark-as-read";
import { UNREAD_COUNT_QUERY_KEY } from "@/features/notification/hook/useGetUnreadNotificationCount";
import { toast } from "@/components/ui/toast";

export default function useMarkNotificationAsRead() {
  const queryClient = useQueryClient();
  const t = useTranslations("Notifications.markRead");

  return useMutation({
    mutationFn: (id: string) => MarkNotificationAsRead(id),

    onSuccess: (_data, id) => {
      toast.add({
        type: "success",
        description: t("success"),
        priority: "high",
      });

      queryClient.invalidateQueries({ queryKey: ["my-notifications"] });
      queryClient.invalidateQueries({ queryKey: ["my-notification", id] });
      queryClient.invalidateQueries({ queryKey: UNREAD_COUNT_QUERY_KEY });
    },

    onError: (error) => {
      console.error("Mark Notification As Read Error:", error);

      toast.add({
        type: "error",
        description: t("error"),
        priority: "high",
      });
    },
  });
}
