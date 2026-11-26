"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowLeft, ArrowRight, Bell, CheckCheck, Trash2 } from "lucide-react";

import { useRouter } from "@/i18n/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import useGetNotificationDetails from "@/features/notification/hooks/useGetNotificationDetails";
import useMarkNotificationAsRead from "@/features/notification/hooks/useMarkNotificationAsRead";
import DeleteNotificationDialog from "@/features/notification/components/Dialog/delete-notification-dialog";

interface MyNotificationDetailsProps {
  id: string;
}

export default function MyNotificationDetails({
  id,
}: MyNotificationDetailsProps) {
  const [deleteOpen, setDeleteOpen] = useState(false);

  const { data: notification, isLoading, isError } =
    useGetNotificationDetails(id);
  const markAsRead = useMarkNotificationAsRead();

  const t = useTranslations("Notifications.details");
  const locale = useLocale();
  const router = useRouter();

  const isArabic = locale === "ar";

  const formatDate = (date: string | null) => {
    if (!date) return "-";

    const value = new Date(date);

    return Number.isNaN(value.getTime())
      ? date
      : new Intl.DateTimeFormat(isArabic ? "ar-IQ" : "en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }).format(value);
  };

  const goBack = () => router.push("/notifications/my");

  if (isLoading) {
    return (
      <div className="space-y-4 p-4">
        <div className="h-8 w-48 animate-pulse rounded-md bg-muted" />
        <div className="h-64 animate-pulse rounded-xl bg-muted" />
      </div>
    );
  }

  if (isError || !notification) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center gap-3 p-4 text-center">
        <Bell className="h-10 w-10 text-muted-foreground" />
        <h2 className="text-lg font-semibold">{t("error")}</h2>
        <Button variant="outline" onClick={goBack}>
          {t("back")}
        </Button>
      </div>
    );
  }

  const hasData =
    notification.data !== null &&
    notification.data !== undefined &&
    notification.data !== "";

  const dataText =
    typeof notification.data === "string"
      ? notification.data
      : JSON.stringify(notification.data, null, 2);

  return (
    <div className="space-y-6 p-4 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">{t("title")}</h1>
          <p className="text-sm text-muted-foreground">{t("description")}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!notification.is_read && (
            <Button
              type="button"
              disabled={markAsRead.isPending}
              onClick={() => markAsRead.mutate(notification.id)}
            >
              <CheckCheck className="size-4" />
              {t("markAsRead")}
            </Button>
          )}

          <Button
            type="button"
            variant="destructive"
            onClick={() => setDeleteOpen(true)}
          >
            <Trash2 className="size-4" />
            {t("delete")}
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={goBack}
            className="gap-2"
          >
            {isArabic ? (
              <ArrowRight className="h-4 w-4" />
            ) : (
              <ArrowLeft className="h-4 w-4" />
            )}
            {t("back")}
          </Button>
        </div>
      </div>

      <section className="rounded-xl border bg-card p-5 shadow-sm sm:p-6">
        <div className="mb-6 flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Bell className="h-5 w-5" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="break-words font-semibold">
                {notification.title}
              </h2>

              {notification.is_read ? (
                <Badge variant="secondary">{t("read")}</Badge>
              ) : (
                <Badge>{t("unread")}</Badge>
              )}
            </div>

            <p className="mt-1 text-sm text-muted-foreground">
              {notification.type}
            </p>
          </div>
        </div>

        <div className="space-y-5">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">{t("body")}</p>
            <p className="whitespace-pre-wrap break-words">
              {notification.body || "-"}
            </p>
          </div>

          {hasData && (
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">{t("data")}</p>
              <pre
                dir="ltr"
                className="overflow-x-auto rounded-lg bg-muted p-3 text-xs"
              >
                {dataText}
              </pre>
            </div>
          )}

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">{t("createdAt")}</p>
              <p className="font-medium">{formatDate(notification.created_at)}</p>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">{t("readAt")}</p>
              <p className="font-medium">{formatDate(notification.read_at)}</p>
            </div>
          </div>
        </div>
      </section>

      <DeleteNotificationDialog
        scope="my"
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        notification={notification}
        onDeleted={goBack}
      />
    </div>
  );
}
