"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { Pencil, Trash2 } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";
import { dataTableFeatures } from "@/components/shared/data-table/data-table-features";
import { Button } from "@/components/ui/button";
import type { Manufacturer } from "@/features/manufacturer/types/get-all-manufacturer";
import { Checkbox } from "@/components/ui/checkbox";
import ToneBadge from "@/components/shared/tone-badge";
import Link from "next/link";
interface ManufacturerColumnsProps {
  onEdit: (manufacturer: Manufacturer) => void;
  onDelete: (manufacturer: Manufacturer) => void;
}

export default function useManufacturerColumns({
  onEdit,
  onDelete,
}: ManufacturerColumnsProps): ColumnDef<typeof dataTableFeatures, Manufacturer>[] {
  const t = useTranslations("Manufacturer.table");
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
      accessorKey: "name",
      header: t("name"),
      cell: ({ row }) => (
        <Link
          href={`/${locale}/manufacturers/${row.original.id}`}
          className="font-medium text-primary hover:underline"
        >
          {row.original.name}
        </Link>
      ),
    },
    {
      accessorKey: "country",
      header: t("country"),
      cell: ({ row }) => (
        <ToneBadge tone="info">{row.original.country}</ToneBadge>
      ),
    },
    {
      accessorKey: "created_at",
      header: t("createdAt"),
      cell: ({ row }) =>
        new Intl.DateTimeFormat(locale, {
          year: "numeric",
          month: "long",
          day: "numeric",
        }).format(new Date(row.original.created_at)),
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => onEdit(row.original)}
            aria-label={t("edit")}
          >
            <Pencil className="h-4 w-4" />
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => onDelete(row.original)}
            aria-label={t("delete")}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];
}
