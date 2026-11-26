"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { dataTableFeatures } from "@/components/shared/data-table/data-table-features";
import type { Category } from "@/features/categories/types/get-categories-type";
import { useLocale, useTranslations } from "next-intl";
import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import Link from "next/link";

interface CategoriesColumnsProps {
  onEdit: (category: Category) => void;
  onDelete: (category: Category) => void;
}

export default function useCategoriesColumns({
  onEdit,
  onDelete,
}: CategoriesColumnsProps): ColumnDef<typeof dataTableFeatures, Category>[] {
  const t = useTranslations("Categories.table");
  const locale = useLocale();

  const formatDate = (value: string) => {
    return new Intl.DateTimeFormat(locale, {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(new Date(value));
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
          aria-label={t("SelectAll")}
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label={t("SelectRow")}
        />
      ),
    },
    {
      accessorKey: "id",
      header: t("ID"),
    },
    {
      accessorKey: "name",
      header: t("Name"),
      cell: ({ row }) => (
        <Link
          href={`/categories/${row.original.id}`}
          className="font-medium text-primary hover:underline"
        >
          {row.original.name}
        </Link>
      ),
    },
    {
      accessorKey: "created_at",
      header: t("CreatedAt"),
      cell: ({ row }) => formatDate(row.original.created_at),
    },
    {
      accessorKey: "updated_at",
      header: t("UpdatedAt"),
      cell: ({ row }) => formatDate(row.original.updated_at),
    },
    {
      id: "actions",
      header: "",
      enableSorting: false,
      enableHiding: false,
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => onEdit(row.original)}
            aria-label={t("Edit")}
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(row.original)}
            aria-label={t("Delete")}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];
}
