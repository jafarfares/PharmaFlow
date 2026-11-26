"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { useTranslations } from "next-intl";

import { dataTableFeatures } from "@/components/shared/data-table/data-table-features";
import ToneBadge from "@/components/shared/tone-badge";
import { Checkbox } from "@/components/ui/checkbox";
import Action from "@/features/staff/components/Action";
import type { Staff } from "@/features/staff/types/staff.type";

export default function useStaffColumns(): ColumnDef<
  typeof dataTableFeatures,
  Staff
>[] {
  const t = useTranslations("Staff");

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
          aria-label={t("selectRow", { name: row.original.name })}
        />
      ),
      enableHiding: false,
    },
    {
      accessorKey: "id",
      header: t("columns.id"),
    },
    {
      accessorKey: "name",
      header: t("columns.name"),
      cell: ({ row }) => (
        <span className="font-medium">{row.original.name}</span>
      ),
    },
    {
      accessorKey: "email",
      header: t("columns.email"),
    },
    {
      accessorKey: "phone",
      header: t("columns.phone"),
      cell: ({ row }) => (
        <span dir="ltr" className="inline-block">
          {row.original.phone || "—"}
        </span>
      ),
    },
    {
      accessorKey: "is_active",
      header: t("columns.status"),
      cell: ({ row }) => {
        const isActive = row.original.is_active;
        return (
          <ToneBadge dot tone={isActive ? "success" : "neutral"}>
            {isActive ? t("status.active") : t("status.inactive")}
          </ToneBadge>
        );
      },
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }) => (
        <Action id={row.original.id} name={row.original.name} />
      ),
    },
  ];
}
