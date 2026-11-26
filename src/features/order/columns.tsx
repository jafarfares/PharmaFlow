"use client";

import ToneBadge from "@/components/shared/tone-badge";

import type { ColumnDef } from "@tanstack/react-table";
import { Pencil, Trash2 } from "lucide-react";

import type { Order } from "@/features/order/types/order";
import { dataTableFeatures } from "@/components/shared/data-table/data-table-features";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import {
  formatAmount,
  formatOrderDate,
  getOrderTotal,
} from "@/features/order/utils/order-utils";

export interface OrderColumnLabels {
  id: string;
  code: string;
  buyer: string;
  seller: string;
  placedBy: string;
  total: string;
  status: string;
  createdAt: string;
  selectAll: string;
  selectRow: string;
  edit: string;
  delete: string;
  statusLabel: (status: string) => string;
}

interface OrderColumnsProps {
  labels: OrderColumnLabels;
  locale: string;
  onEdit: (order: Order) => void;
  onDelete: (order: Order) => void;
  onShow: (order: Order) => void;
}

export function getOrderColumns({
  labels,
  locale,
  onEdit,
  onDelete,
  onShow,
}: OrderColumnsProps): ColumnDef<typeof dataTableFeatures, Order>[] {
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
      accessorKey: "code",
      header: labels.code,
      cell: ({ row }) => (
        <button
          type="button"
          className="font-medium text-primary hover:underline"
          onClick={() => onShow(row.original)}
        >
          {row.original.code ?? `#${row.original.id}`}
        </button>
      ),
    },
    {
      id: "buyer",
      accessorFn: (row) => row.buyer?.name,
      header: labels.buyer,
    },
    {
      id: "seller",
      accessorFn: (row) => row.seller?.name,
      header: labels.seller,
    },
    {
      id: "placed_by",
      accessorFn: (row) => row.placed_by?.name,
      header: labels.placedBy,
    },
    {
      id: "total",
      header: labels.total,
      cell: ({ row }) => {
        const total = getOrderTotal(row.original);
        return (
          <span className="font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
            {total === null ? "—" : formatAmount(total, locale)}
          </span>
        );
      },
    },
    {
      accessorKey: "status",
      header: labels.status,
      cell: ({ row }) => (
        <ToneBadge dot tone="info">
          {labels.statusLabel(row.original.status)}
        </ToneBadge>
      ),
    },
    {
      accessorKey: "created_at",
      header: labels.createdAt,
      cell: ({ row }) => (
        <span>{formatOrderDate(row.original.created_at, locale)}</span>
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
