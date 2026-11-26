"use client";

import { useState } from "react";
import { Inbox, Plus } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import DataTable from "@/components/shared/data-table/data-table";
import Loading from "@/app/[locale]/loading";
import StaffError from "@/app/[locale]/error";

import useGetNotifications from "@/features/notification/hooks/useGetNotifications";
import useNotificationColumns from "@/features/notification/column";
import CreateNotificationDialog from "@/features/notification/components/Dialog/create-notification-dialog";
import DeleteNotificationDialog from "@/features/notification/components/Dialog/delete-notification-dialog";
import type { Notification as NotificationType } from "@/features/notification/types/notification";

export default function Notifications() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [createOpen, setCreateOpen] = useState(false);
  const [notificationToDelete, setNotificationToDelete] =
    useState<NotificationType | null>(null);

  const { data, isLoading, isError } = useGetNotifications(page, pageSize);

  const t = useTranslations("Notifications");

  const columns = useNotificationColumns({
    onDelete: setNotificationToDelete,
  });

  return (
    <div className="space-y-4 p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold">{t("Notifications")}</h2>
          <p className="text-sm text-muted-foreground">
            {t("Manage all notifications")}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button className="w-fit" onClick={() => setCreateOpen(true)}>
            <Plus className="size-4" />
            {t("Create Notification")}
          </Button>

          <Button
            variant="outline"
            className="w-fit"
            nativeButton={false}
            render={<Link href="/notifications/my" />}
          >
            <Inbox className="size-4" />
            {t("My Notifications")}
          </Button>
        </div>
      </div>

      <CreateNotificationDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
      />

      <DeleteNotificationDialog
        scope="general"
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
