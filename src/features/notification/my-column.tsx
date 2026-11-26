"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { CheckCheck, Trash2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { dataTableFeatures } from "@/components/shared/data-table/data-table-features";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import ToneBadge from "@/components/shared/tone-badge";
import type { MyNotification } from "@/features/notification/types/notification";

interface MyNotificationColumnsProps {
  onMarkAsRead: (notification: MyNotification) => void;
  onDelete: (notification: MyNotification) => void;
  markingId: string | null;
}

export default function useMyNotificationColumns({
  onMarkAsRead,
  onDelete,
  markingId,
}: MyNotificationColumnsProps): ColumnDef<
  typeof dataTableFeatures,
  MyNotification
>[] {
  const t = useTranslations("Notifications.myTable");
  const locale = useLocale();

  return [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() &&
              !table.getIsAllPageRowsSelected())
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label={t("selectAll")}
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label={t("selectRow")}
        />
      ),
    },
    {
      accessorKey: "title",
      header: t("title"),
      cell: ({ row }) => (
        <div className="flex max-w-sm items-start gap-2">
          {!row.original.is_read && (
            <span
              className="mt-1.5 size-2 shrink-0 rounded-full bg-primary"
              aria-hidden
            />
          )}

          <div className="min-w-0">
            <Link
              href={`/notifications/my/${encodeURIComponent(row.original.id)}`}
              className={`block truncate hover:underline ${
                row.original.is_read
                  ? "text-foreground"
                  : "font-semibold text-primary"
              }`}
            >
              {row.original.title}
            </Link>
            <p className="truncate text-xs text-muted-foreground">
              {row.original.body}
            </p>
          </div>
        </div>
      ),
    },
    {
      accessorKey: "type",
      header: t("type"),
      cell: ({ row }) => <ToneBadge tone="info">{row.original.type}</ToneBadge>,
    },
    {
      accessorKey: "is_read",
      header: t("status"),
      cell: ({ row }) =>
        row.original.is_read ? (
          <ToneBadge tone="neutral">{t("read")}</ToneBadge>
        ) : (
          <ToneBadge dot tone="info">{t("unread")}</ToneBadge>
        ),
    },
    {
      accessorKey: "created_at",
      header: t("createdAt"),
      cell: ({ row }) => {
        const date = new Date(row.original.created_at);

        return Number.isNaN(date.getTime())
          ? row.original.created_at
          : new Intl.DateTimeFormat(locale, {
              year: "numeric",
              month: "short",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            }).format(date);
      },
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }) => (
        <div className="flex items-center gap-1">
          {!row.original.is_read && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              disabled={markingId === row.original.id}
              onClick={() => onMarkAsRead(row.original)}
              aria-label={t("markAsRead")}
              title={t("markAsRead")}
            >
              <CheckCheck className="h-4 w-4" />
            </Button>
          )}

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => onDelete(row.original)}
            aria-label={t("delete")}
            title={t("delete")}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];
}
