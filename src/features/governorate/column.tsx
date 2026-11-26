"use client";

import ToneBadge from "@/components/shared/tone-badge";

import type { ColumnDef } from "@tanstack/react-table";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { dataTableFeatures } from "@/components/shared/data-table/data-table-features";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import type { Governorate } from "@/features/governorate/types/get-all-governorates";
import { isGovernorateVisible } from "@/features/governorate/utils/is-visible";

export default function useGovernorateColumns(): ColumnDef<
  typeof dataTableFeatures,
  Governorate
>[] {
  const t = useTranslations("Governorates.table");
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
      accessorKey: "id",
      header: t("id"),
    },
    {
      accessorKey: "name",
      header: t("name"),
      cell: ({ row }) => (
        <Link
          href={`/${locale}/governorates/${row.original.id}`}
          className="font-medium text-primary hover:underline"
        >
          {row.original.name}
        </Link>
      ),
    },
    {
      accessorKey: "visible",
      header: t("visible"),
      cell: ({ row }) =>
        isGovernorateVisible(row.original.visible) ? (
          <ToneBadge dot tone="success">{t("visibleYes")}</ToneBadge>
        ) : (
          <ToneBadge dot tone="neutral">{t("visibleNo")}</ToneBadge>
        ),
    },
    {
      accessorKey: "created_at",
      header: t("createdAt"),
      cell: ({ row }) =>
        row.original.created_at
          ? new Intl.DateTimeFormat(locale, {
              year: "numeric",
              month: "long",
              day: "numeric",
            }).format(new Date(row.original.created_at))
          : "-",
    },
  ];
}
