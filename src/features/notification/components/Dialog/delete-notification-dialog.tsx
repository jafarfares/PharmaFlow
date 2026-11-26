"use client";

import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import useDeleteNotification from "@/features/notification/hooks/useDeleteNotification";
import useDeleteMyNotification from "@/features/notification/hooks/useDeleteMyNotification";

interface DeleteNotificationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** "general" -> DELETE /notification/{id}, "my" -> DELETE /notification/my/{id} */
  scope: "general" | "my";
  notification: { id: number | string; title: string } | null;
  onDeleted?: () => void;
}

export default function DeleteNotificationDialog({
  open,
  onOpenChange,
  scope,
  notification,
  onDeleted,
}: DeleteNotificationDialogProps) {
  const t = useTranslations("Notifications.deleteDialog");

  const deleteGeneral = useDeleteNotification();
  const deleteMine = useDeleteMyNotification();

  const isDeleting = deleteGeneral.isPending || deleteMine.isPending;

  const handleDelete = () => {
    if (!notification) return;

    const options = {
      onSuccess: () => {
        onOpenChange(false);
        onDeleted?.();
      },
    };

    if (scope === "my") {
      deleteMine.mutate(String(notification.id), options);
    } else {
      deleteGeneral.mutate(Number(notification.id), options);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!isDeleting) {
          onOpenChange(nextOpen);
        }
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("title")}</DialogTitle>

          <DialogDescription>
            {t("description", { name: notification?.title ?? "" })}
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            disabled={isDeleting}
            onClick={() => onOpenChange(false)}
          >
            {t("cancel")}
          </Button>

          <Button
            type="button"
            variant="destructive"
            disabled={isDeleting || !notification}
            onClick={handleDelete}
          >
            {isDeleting ? t("deleting") : t("confirm")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
