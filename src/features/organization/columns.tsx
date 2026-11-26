"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { ClipboardCheck, Pencil, Trash2 } from "lucide-react";

import type { Organization } from "@/features/organization/types/organization";
import { dataTableFeatures } from "@/components/shared/data-table/data-table-features";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import ToneBadge from "@/components/shared/tone-badge";

export interface OrganizationColumnLabels {
  id: string;
  name: string;
  type: string;
  admin: string;
  email: string;
  license: string;
  governorate: string;
  accountStatus: string;
  status: string;
  selectAll: string;
  selectRow: string;
  edit: string;
  review: string;
  delete: string;
  typeLabel: (type: string) => string;
  statusLabel: (status: string) => string;
}

interface OrganizationColumnsProps {
  labels: OrganizationColumnLabels;
  onEdit: (organization: Organization) => void;
  onReview: (organization: Organization) => void;
  onDelete: (organization: Organization) => void;
  onShow: (organization: Organization) => void;
}

export function getOrganizationColumns({
  labels,
  onEdit,
  onReview,
  onDelete,
  onShow,
}: OrganizationColumnsProps): ColumnDef<typeof dataTableFeatures, Organization>[] {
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
      id: "name",
      header: labels.name,
      cell: ({ row }) => (
        <button
          type="button"
          className="font-medium text-primary hover:underline"
          onClick={() => onShow(row.original)}
        >
          {row.original.organization?.name ?? row.original.admin_name}
        </button>
      ),
    },
    {
      accessorKey: "type",
      header: labels.type,
      cell: ({ row }) => (
        <ToneBadge
          tone={
            row.original.type === "pharmacy"
              ? "success"
              : row.original.type === "warehouse"
                ? "warning"
                : "info"
          }
        >
          {labels.typeLabel(row.original.type)}
        </ToneBadge>
      ),
    },
    { accessorKey: "admin_name", header: labels.admin },
    { accessorKey: "admin_email", header: labels.email },
    {
      id: "license",
      accessorFn: (row) => row.organization?.license_number,
      header: labels.license,
    },
    {
      id: "governorate",
      accessorFn: (row) => row.organization?.governorate?.name,
      header: labels.governorate,
    },
    { accessorKey: "account_status", header: labels.accountStatus },
    {
      id: "status",
      header: labels.status,
      cell: ({ row }) => (
        row.original.organization ? (
          <ToneBadge
            dot
            tone={
              row.original.organization.status === "1"
                ? "success"
                : row.original.organization.status === "2"
                  ? "danger"
                  : "warning"
            }
          >
            {labels.statusLabel(row.original.organization.status)}
          </ToneBadge>
        ) : (
          "—"
        )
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
            onClick={() => onReview(row.original)}
            aria-label={labels.review}
          >
            <ClipboardCheck className="h-4 w-4" />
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
