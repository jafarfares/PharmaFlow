"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { DeleteMyNotification } from "@/features/notification/api/my-notifications/delete-my-notification";
import { UNREAD_COUNT_QUERY_KEY } from "@/features/notification/hook/useGetUnreadNotificationCount";
import { toast } from "@/components/ui/toast";

export default function useDeleteMyNotification() {
  const queryClient = useQueryClient();
  const t = useTranslations("Notifications.delete");

  return useMutation({
    mutationFn: (id: string) => DeleteMyNotification(id),

    onSuccess: (_data, id) => {
      toast.add({
        type: "success",
        description: t("success"),
        priority: "high",
      });

      queryClient.invalidateQueries({ queryKey: ["my-notifications"] });
      queryClient.removeQueries({ queryKey: ["my-notification", id] });
      queryClient.invalidateQueries({ queryKey: UNREAD_COUNT_QUERY_KEY });
    },

    onError: (error) => {
      console.error("Delete My Notification Error:", error);

      toast.add({
        type: "error",
        description: t("error"),
        priority: "high",
      });
    },
  });
}
