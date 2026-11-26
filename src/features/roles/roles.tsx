"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";

import { useRouter } from "@/i18n/navigation";
import DataTable from "@/components/shared/data-table/data-table";
import {
  FilterSelect,
  TableActions,
  TableSearchInput,
  exportToCsv,
  useClientPagination,
} from "@/components/shared/data-table/table-toolbar";
import ConfirmDeleteDialog from "@/components/shared/confirm-dialog";
import Loading from "@/app/[locale]/loading";
import StaffError from "@/app/[locale]/error";

import { HeadButton } from "@/features/roles/components/header/head-button";
import { HeadText } from "@/features/roles/components/header/head-text";
import { useGetRoles } from "@/features/roles/hooks/useGetRoles";
import { useDeleteRole } from "@/features/roles/hooks/useDeleteRole";
import useRoleColumns from "@/features/roles/table/columns";
import type { Role } from "@/features/roles/types/role.type";

// The list is loaded once and searched / filtered / paginated on the client.
const FETCH_SIZE = 100;

export function RolesTable() {
  const t = useTranslations("roles");
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [organizationFilter, setOrganizationFilter] = useState("all");
  const [roleToDelete, setRoleToDelete] = useState<Role | null>(null);

  const { data, isPending, isError } = useGetRoles(1, FETCH_SIZE);
  const {
    mutate: deleteRole,
    isPending: isDeleting,
    variables: deletingVariables,
  } = useDeleteRole();

  const roles = useMemo(() => data?.data ?? [], [data]);

  const organizationTypes = useMemo(
    () => Array.from(new Set(roles.map((role) => role.organizationable_type))),
    [roles],
  );

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    return roles.filter((role) => {
      const matchesSearch =
        !query ||
        role.name.toLowerCase().includes(query) ||
        role.organizationable_type.toLowerCase().includes(query) ||
        String(role.id).includes(query);

      const matchesType =
        typeFilter === "all" ||
        (typeFilter === "admin" ? role.is_admin : !role.is_admin);

      const matchesOrganization =
        organizationFilter === "all" ||
        role.organizationable_type === organizationFilter;

      return matchesSearch && matchesType && matchesOrganization;
    });
  }, [roles, search, typeFilter, organizationFilter]);

  const { pageItems, pagination, resetPage } = useClientPagination(filtered, 10);

  const columns = useRoleColumns({
    onEdit: (role) => router.push(`/roles/edit/${role.id}`),
    onDelete: setRoleToDelete,
    isDeleting: (role) => isDeleting && deletingVariables?.id === role.id,
  });

  const hasFilters =
    search !== "" || typeFilter !== "all" || organizationFilter !== "all";

  const resetFilters = () => {
    setSearch("");
    setTypeFilter("all");
    setOrganizationFilter("all");
    resetPage();
  };

  const handleExport = () => {
    exportToCsv(
      "roles.csv",
      [
        t("columns.id"),
        t("columns.name"),
        t("columns.organization"),
        t("columns.type"),
        t("columns.permissions"),
        t("columns.createdAt"),
      ],
      filtered.map((role: Role) => [
        role.id,
        role.name,
        role.organizationable_type,
        role.is_admin ? t("admin") : t("standard"),
        role.permissions?.length ?? 0,
        role.created_at,
      ]),
    );
  };

  return (
    <div className="space-y-4 p-4">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <HeadText />
        <HeadButton />
      </header>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <TableSearchInput
          value={search}
          onChange={(value) => {
            setSearch(value);
            resetPage();
          }}
          placeholder={t("Search roles")}
        />

        <div className="flex flex-wrap items-center gap-2">
          <FilterSelect
            value={typeFilter}
            onChange={(value) => {
              setTypeFilter(value);
              resetPage();
            }}
            ariaLabel={t("filters.type")}
            options={[
              { value: "all", label: t("filters.allTypes") },
              { value: "admin", label: t("admin") },
              { value: "standard", label: t("standard") },
            ]}
          />

          {organizationTypes.length > 1 && (
            <FilterSelect
              value={organizationFilter}
              onChange={(value) => {
                setOrganizationFilter(value);
                resetPage();
              }}
              ariaLabel={t("filters.organization")}
              options={[
                { value: "all", label: t("filters.allOrganizations") },
                ...organizationTypes.map((type) => ({
                  value: type,
                  label: type,
                })),
              ]}
            />
          )}

          <TableActions
            canReset={hasFilters}
            onReset={resetFilters}
            onExport={handleExport}
            exportDisabled={filtered.length === 0}
          />
        </div>
      </div>

      {isPending ? (
        <Loading />
      ) : isError ? (
        <StaffError message={t("loadError")} />
      ) : (
        <DataTable
          columns={columns}
          data={pageItems}
          emptyMessage={t("noResults")}
          onRowClick={(role) => router.push(`/roles/show-role/${role.id}`)}
          pagination={pagination}
        />
      )}

      <ConfirmDeleteDialog
        open={roleToDelete !== null}
        onOpenChange={(open) => {
          if (!open) setRoleToDelete(null);
        }}
        name={roleToDelete?.name}
        isPending={isDeleting}
        onConfirm={() => {
          if (!roleToDelete) return;
          deleteRole(
            { id: roleToDelete.id },
            { onSettled: () => setRoleToDelete(null) },
          );
        }}
      />
    </div>
  );
}
