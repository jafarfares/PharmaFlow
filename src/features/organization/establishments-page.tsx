"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

import DataTable from "@/components/shared/data-table/data-table";
import Loading from "@/app/[locale]/loading";
import StaffError from "@/app/[locale]/error";

import HeaderEstablishments from "@/features/organization/components/header/header";
import Search from "@/features/organization/components/search&create/search";
import DeleteOrganizationDialog from "@/features/organization/components/Dialog/delete-organization-dialog";
import EditOrganizationDialog from "@/features/organization/components/Dialog/edit-organization-dialog";
import ReviewOrganizationDialog from "@/features/organization/components/Dialog/review-organization-dialog";
import { getOrganizationColumns } from "@/features/organization/columns";
import { useGetOrganizations } from "@/features/organization/hook/useOrganizations";
import useDebouncedValue from "@/features/organization/hook/useDebouncedValue";
import useOrganizationLabels from "@/features/organization/hook/useOrganizationLabels";
import type {
  Organization,
  OrganizationType,
} from "@/features/organization/types/organization";

export default function Establishments() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");
  const [status, setStatus] = useState("all");
  const [toDelete, setToDelete] = useState<Organization | null>(null);
  const [toEdit, setToEdit] = useState<Organization | null>(null);
  const [toReview, setToReview] = useState<Organization | null>(null);

  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations("Establishments");
  const tc = useTranslations("Establishments.columns");
  const { typeLabel, statusLabel } = useOrganizationLabels();

  const debouncedSearch = useDebouncedValue(search.trim());

  const { data, isPending, isError } = useGetOrganizations({
    page,
    per_page: pageSize,
    search: debouncedSearch || undefined,
    type: type === "all" ? undefined : (type as OrganizationType),
    status: status === "all" ? undefined : Number(status),
  });

  const columns = getOrganizationColumns({
    labels: {
      id: tc("id"),
      name: tc("name"),
      type: tc("type"),
      admin: tc("admin"),
      email: tc("email"),
      license: tc("license"),
      governorate: tc("governorate"),
      accountStatus: tc("accountStatus"),
      status: tc("status"),
      selectAll: tc("selectAll"),
      selectRow: tc("selectRow"),
      edit: tc("edit"),
      review: tc("review"),
      delete: tc("delete"),
      typeLabel,
      statusLabel,
    },
    onEdit: setToEdit,
    onReview: setToReview,
    onDelete: setToDelete,
    onShow: (organization) =>
      router.push(`/${locale}/establishments/${organization.id}`),
  });

  if (isPending) return <Loading />;

  if (isError) return <StaffError message={t("loadError")} />;

  const rows = data?.data ?? [];

  return (
    <main className="space-y-4 p-4">
      <HeaderEstablishments />
      <Search
        search={search}
        onSearchChange={(value) => {
          setSearch(value);
          setPage(1);
        }}
        type={type}
        onTypeChange={(value) => {
          setType(value);
          setPage(1);
        }}
        status={status}
        onStatusChange={(value) => {
          setStatus(value);
          setPage(1);
        }}
      />

      <DeleteOrganizationDialog
        open={toDelete !== null}
        onOpenChange={(open) => {
          if (!open) setToDelete(null);
        }}
        organization={toDelete}
      />

      {toEdit && (
        <EditOrganizationDialog
          open
          onOpenChange={(open) => {
            if (!open) setToEdit(null);
          }}
          organization={toEdit}
        />
      )}

      {toReview && (
        <ReviewOrganizationDialog
          open
          onOpenChange={(open) => {
            if (!open) setToReview(null);
          }}
          organization={toReview}
        />
      )}

      <DataTable
        columns={columns}
        data={rows}
        pagination={{
          currentPage: page,
          lastPage: data?.meta?.last_page ?? 1,
          total: data?.meta?.total ?? rows.length,
          onPageChange: setPage,
          pageSize,
          onPageSizeChange: (size: number) => {
            setPageSize(size);
            setPage(1);
          },
        }}
      />
    </main>
  );
}
