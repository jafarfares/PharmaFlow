"use client";

import { useState } from "react";
import { CheckCheck, ListChecks } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import DataTable from "@/components/shared/data-table/data-table";
import Loading from "@/app/[locale]/loading";
import StaffError from "@/app/[locale]/error";

import useGetMyNotifications from "@/features/notification/hooks/useGetMyNotifications";
import useGetUnreadNotificationCount from "@/features/notification/hooks/useGetUnreadNotificationCount";
import useMarkNotificationAsRead from "@/features/notification/hooks/useMarkNotificationAsRead";
import useMarkAllNotificationsAsRead from "@/features/notification/hooks/useMarkAllNotificationsAsRead";
import useMyNotificationColumns from "@/features/notification/my-column";
import DeleteNotificationDialog from "@/features/notification/components/Dialog/delete-notification-dialog";
import type { MyNotification } from "@/features/notification/types/notification";

export default function MyNotifications() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [notificationToDelete, setNotificationToDelete] =
    useState<MyNotification | null>(null);

  const { data, isLoading, isError } = useGetMyNotifications(page, pageSize);
  const { data: unreadCount = 0 } = useGetUnreadNotificationCount();

  const markAsRead = useMarkNotificationAsRead();
  const markAllAsRead = useMarkAllNotificationsAsRead();

  const t = useTranslations("Notifications");

  const columns = useMyNotificationColumns({
    onMarkAsRead: (notification) => {
      if (!notification.is_read) {
        markAsRead.mutate(notification.id);
      }
    },
    onDelete: setNotificationToDelete,
    markingId: markAsRead.isPending ? (markAsRead.variables ?? null) : null,
  });

  return (
    <div className="space-y-4 p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold">{t("My Notifications")}</h2>
          <p className="text-sm text-muted-foreground">
            {t("unreadSummary", { count: unreadCount })}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            disabled={unreadCount === 0 || markAllAsRead.isPending}
            onClick={() => markAllAsRead.mutate()}
          >
            <CheckCheck className="size-4" />
            {markAllAsRead.isPending
              ? t("markAllRead.pending")
              : t("markAllRead.label")}
          </Button>

          <Button variant="outline" nativeButton={false} render={<Link href="/notifications" />}>
            <ListChecks className="size-4" />
            {t("Manage all notifications")}
          </Button>
        </div>
      </div>

      <DeleteNotificationDialog
        scope="my"
        open={notificationToDelete !== null}
        onOpenChange={(open) => {
          if (!open) {
            setNotificationToDelete(null);
          }
        }}
        notification={notificationToDelete}
      />

      {isLoading ? (
        <Loading />
      ) : isError ? (
        <StaffError message={t("Failed to load notifications")} />
      ) : (
        <DataTable
          columns={columns}
          data={data?.data ?? []}
          pagination={{
            currentPage: page,
            lastPage: data?.meta?.last_page ?? 1,
            total: data?.meta?.total ?? 0,
            onPageChange: setPage,
          pageSize,
          onPageSizeChange: (size: number) => {
            setPageSize(size);
            setPage(1);
          },
          }}
        />
      )}
    </div>
  );
}
