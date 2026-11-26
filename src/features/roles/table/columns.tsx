"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { useLocale, useTranslations } from "next-intl";
import { Pencil, Shield, ShieldCheck, Trash2 } from "lucide-react";

import { dataTableFeatures } from "@/components/shared/data-table/data-table-features";
import ToneBadge from "@/components/shared/tone-badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import type { Role } from "@/features/roles/types/role.type";

interface RoleColumnsProps {
  onEdit: (role: Role) => void;
  onDelete: (role: Role) => void;
  isDeleting: (role: Role) => boolean;
}

export default function useRoleColumns({
  onEdit,
  onDelete,
  isDeleting,
}: RoleColumnsProps): ColumnDef<typeof dataTableFeatures, Role>[] {
  const t = useTranslations("roles");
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
      enableHiding: false,
    },
    {
      accessorKey: "id",
      header: t("columns.id"),
      cell: ({ row }) => (
        <span className="font-mono text-muted-foreground">
          #{row.original.id}
        </span>
      ),
    },
    {
      accessorKey: "name",
      header: t("columns.name"),
      cell: ({ row }) => (
        <div className="flex items-center gap-2 font-medium">
          {row.original.is_admin ? (
            <ShieldCheck className="size-4 text-primary" />
          ) : (
            <Shield className="size-4 text-muted-foreground" />
          )}
          {row.original.name}
        </div>
      ),
    },
    {
      accessorKey: "organizationable_type",
      header: t("columns.organization"),
      cell: ({ row }) => (
        <div className="flex flex-col">
          <ToneBadge tone="teal" className="capitalize">
            {row.original.organizationable_type}
          </ToneBadge>
          <span className="text-xs text-muted-foreground">
            {t("columns.organizationId", {
              id: row.original.organizationable_id,
            })}
          </span>
        </div>
      ),
    },
    {
      accessorKey: "is_admin",
      header: t("columns.type"),
      cell: ({ row }) =>
        row.original.is_admin ? (
          <ToneBadge tone="violet">{t("admin")}</ToneBadge>
        ) : (
          <ToneBadge tone="neutral">{t("standard")}</ToneBadge>
        ),
    },
    {
      id: "permissions",
      accessorFn: (role) => role.permissions?.length ?? 0,
      header: t("columns.permissions"),
      cell: ({ row }) => (
        <ToneBadge tone="info">
          {t("permissionsCount", {
            count: row.original.permissions?.length ?? 0,
          })}
        </ToneBadge>
      ),
    },
    {
      accessorKey: "created_at",
      header: t("columns.createdAt"),
      cell: ({ row }) =>
        new Intl.DateTimeFormat(locale, {
          year: "numeric",
          month: "short",
          day: "numeric",
        }).format(new Date(row.original.created_at)),
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }) => {
        const role = row.original;

        return (
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              aria-label={t("edit", { name: role.name })}
              onClick={() => onEdit(role)}
            >
              <Pencil className="size-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label={t("delete", { name: role.name })}
              disabled={isDeleting(role)}
              onClick={() => onDelete(role)}
            >
              <Trash2 className="size-4 text-destructive" />
            </Button>
          </div>
        );
      },
    },
  ];
}
