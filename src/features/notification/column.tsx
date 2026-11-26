"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { Trash2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { dataTableFeatures } from "@/components/shared/data-table/data-table-features";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import ToneBadge from "@/components/shared/tone-badge";
import type { Notification } from "@/features/notification/types/notification";

interface NotificationColumnsProps {
  onDelete: (notification: Notification) => void;
}

export default function useNotificationColumns({
  onDelete,
}: NotificationColumnsProps): ColumnDef<typeof dataTableFeatures, Notification>[] {
  const t = useTranslations("Notifications.table");
  const tOptions = useTranslations("Notifications.options");
  const locale = useLocale();

  const formatDate = (value: string | null) => {
    if (!value) return "-";

    const date = new Date(value);

    return Number.isNaN(date.getTime())
      ? "-"
      : new Intl.DateTimeFormat(locale, {
          year: "numeric",
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }).format(date);
  };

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
      accessorKey: "id",
      header: t("id"),
    },
    {
      accessorKey: "title",
      header: t("title"),
      cell: ({ row }) => (
        <div className="max-w-xs">
          <p className="truncate font-medium">{row.original.title}</p>
          {row.original.body && (
            <p className="truncate text-xs text-muted-foreground">
              {row.original.body}
            </p>
          )}
        </div>
      ),
    },
    {
      accessorKey: "type",
      header: t("type"),
      cell: ({ row }) => <ToneBadge tone="info">{row.original.type}</ToneBadge>,
    },
    {
      accessorKey: "sender_role",
      header: t("sender"),
      cell: ({ row }) =>
        row.original.sender_role ? (
          <ToneBadge tone="violet">
            {tOptions(`senderRole.${row.original.sender_role}`)}
          </ToneBadge>
        ) : (
          "—"
        ),
    },
    {
      accessorKey: "broadcast_to",
      header: t("audience"),
      cell: ({ row }) =>
        row.original.broadcast_to ? (
          <ToneBadge tone="teal">
            {tOptions(`broadcastTo.${row.original.broadcast_to}`)}
          </ToneBadge>
        ) : (
          <ToneBadge tone="neutral">{t("targeted")}</ToneBadge>
        ),
    },
    {
      accessorKey: "status",
      header: t("status"),
      cell: ({ row }) => (
        <ToneBadge
          dot
          tone={
            row.original.status === "sent"
              ? "success"
              : row.original.status === "failed"
                ? "danger"
                : "warning"
          }
        >
          {tOptions(`status.${row.original.status}`)}
        </ToneBadge>
      ),
    },
    {
      accessorKey: "receivers_count",
      header: t("receivers"),
      cell: ({ row }) => row.original.receivers_count ?? "-",
    },
    {
      accessorKey: "sent_at",
      header: t("sentAt"),
      cell: ({ row }) => formatDate(row.original.sent_at),
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }) => (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => onDelete(row.original)}
          aria-label={t("delete")}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      ),
    },
  ];
}
