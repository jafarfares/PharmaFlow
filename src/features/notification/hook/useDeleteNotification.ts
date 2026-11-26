"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { DeleteNotification } from "@/features/notification/api/delete-notification/delete-notification";
import { toast } from "@/components/ui/toast";

export default function useDeleteNotification() {
  const queryClient = useQueryClient();
  const t = useTranslations("Notifications.delete");

  return useMutation({
    mutationFn: (id: number) => DeleteNotification(id),

    onSuccess: () => {
      toast.add({
        type: "success",
        description: t("success"),
        priority: "high",
      });

      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },

    onError: (error) => {
      console.error("Delete Notification Error:", error);

      toast.add({
        type: "error",
        description: t("error"),
        priority: "high",
      });
    },
  });
}
