"use client";

import type { ColumnDef } from "@tanstack/react-table";
import type { Product } from "@/features/product/types/get-all-products-type";
import { dataTableFeatures } from "@/components/shared/data-table/data-table-features";
import { Checkbox } from "@/components/ui/checkbox";
import ToneBadge from "@/components/shared/tone-badge";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";

export interface ProductColumnLabels {
  id: string;
  name: string;
  sku: string;
  scientificName: string;
  brandName: string;
  compound: string;
  dosage: string;
  dosageForm: string;
  category: string;
  manufacturer: string;
  status: string;
  active: string;
  inactive: string;
  actions: string;
  selectAll: string;
  selectRow: string;
  edit: string;
  delete: string;
}

interface ProductColumnsProps {
  labels: ProductColumnLabels;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
  onShow: (product: Product) => void;
}

export function getProductColumns({
  labels,
  onEdit,
  onDelete,
  onShow,
}: ProductColumnsProps): ColumnDef<typeof dataTableFeatures, Product>[] {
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
          aria-label={labels.selectAll}
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label={labels.selectRow}
        />
      ),
    },
    { accessorKey: "id", header: labels.id },
    {
      accessorKey: "name",
      header: labels.name,
      cell: ({ row }) => (
        <button
          type="button"
          className="font-medium text-primary hover:underline"
          onClick={() => onShow(row.original)}
        >
          {row.original.name}
        </button>
      ),
    },
    {
      accessorKey: "sku",
      header: labels.sku,
      cell: ({ row }) => (
        <span className="font-mono text-xs text-muted-foreground">
          {row.original.sku}
        </span>
      ),
    },
    { accessorKey: "scientific_name", header: labels.scientificName },
    { accessorKey: "brand_name", header: labels.brandName },
    { accessorKey: "compound", header: labels.compound },
    { accessorKey: "dosage", header: labels.dosage },
    { accessorKey: "dosage_form", header: labels.dosageForm },
    {
      id: "category",
      accessorFn: (row) => row.category?.name,
      header: labels.category,
      cell: ({ row }) =>
        row.original.category?.name ? (
          <ToneBadge tone="info">{row.original.category.name}</ToneBadge>
        ) : (
          "—"
        ),
    },
    {
      id: "manufacturer",
      accessorFn: (row) => row.manufacturer?.name,
      header: labels.manufacturer,
      cell: ({ row }) =>
        row.original.manufacturer?.name ? (
          <ToneBadge tone="violet">{row.original.manufacturer.name}</ToneBadge>
        ) : (
          "—"
        ),
    },
    {
      accessorKey: "is_active",
      header: labels.status,
      cell: ({ row }) => (
        <ToneBadge
          dot
          tone={isProductActive(row.original.is_active) ? "success" : "neutral"}
        >
          {isProductActive(row.original.is_active)
            ? labels.active
            : labels.inactive}
        </ToneBadge>
      ),
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onEdit(row.original)}
            aria-label={labels.edit}
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(row.original)}
            aria-label={labels.delete}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];
}

function isProductActive(value: unknown): boolean {
  return value === true || value === 1 || value === "1" || value === "true";
}
