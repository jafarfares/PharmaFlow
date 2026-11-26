"use client";

import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { useTranslations } from "next-intl";

import DataTable from "@/components/shared/data-table/data-table";
import {
  FilterSelect,
  TableActions,
  TableSearchInput,
  exportToCsv,
  useClientPagination,
} from "@/components/shared/data-table/table-toolbar";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import Header from "@/features/staff/components/header";
import useStaffColumns from "@/features/staff/table/columns";
import type { Staff, StatusFilter } from "@/features/staff/types/staff.type";

interface StaffTableProps {
  staffData: Staff[];
}

type PhoneFilter = "all" | "with" | "without";

export default function StaffTable({ staffData }: StaffTableProps) {
  const t = useTranslations("Staff");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [phoneFilter, setPhoneFilter] = useState<PhoneFilter>("all");

  const columns = useStaffColumns();

  const filteredRows = useMemo(() => {
    const query = search.trim().toLowerCase();

    return staffData.filter((staff) => {
      const matchesSearch =
        !query ||
        staff.name.toLowerCase().includes(query) ||
        staff.email.toLowerCase().includes(query) ||
        (staff.phone ?? "").toLowerCase().includes(query) ||
        String(staff.id).includes(query);

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "active" ? staff.is_active : !staff.is_active);

      const matchesPhone =
        phoneFilter === "all" ||
        (phoneFilter === "with" ? !!staff.phone : !staff.phone);

      return matchesSearch && matchesStatus && matchesPhone;
    });
  }, [staffData, search, statusFilter, phoneFilter]);

  const { pageItems, pagination, resetPage } = useClientPagination(
    filteredRows,
    10,
  );

  const hasFilters =
    search !== "" || statusFilter !== "all" || phoneFilter !== "all";

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("all");
    setPhoneFilter("all");
    resetPage();
  };

  const handleExport = () => {
    exportToCsv(
      "staff.csv",
      [
        t("columns.id"),
        t("columns.name"),
        t("columns.email"),
        t("columns.phone"),
        t("columns.status"),
      ],
      filteredRows.map((staff) => [
        staff.id,
        staff.name,
        staff.email,
        staff.phone,
        staff.is_active ? t("status.active") : t("status.inactive"),
      ]),
    );
  };

  return (
    <div className="space-y-5 p-6">
      <Header rows={staffData} />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <TableSearchInput
          value={search}
          onChange={(value) => {
            setSearch(value);
            resetPage();
          }}
          placeholder={t("searchPlaceholder")}
        />

        <div className="flex flex-wrap items-center gap-2">
          <FilterSelect
            value={statusFilter}
            onChange={(value) => {
              setStatusFilter(value as StatusFilter);
              resetPage();
            }}
            ariaLabel={t("filters.status")}
            options={[
              { value: "all", label: t("filters.allStatus") },
              { value: "active", label: t("status.active") },
              { value: "inactive", label: t("status.inactive") },
            ]}
          />

          <FilterSelect
            value={phoneFilter}
            onChange={(value) => {
              setPhoneFilter(value as PhoneFilter);
              resetPage();
            }}
            ariaLabel={t("filters.phone")}
            options={[
              { value: "all", label: t("filters.anyPhone") },
              { value: "with", label: t("filters.withPhone") },
              { value: "without", label: t("filters.withoutPhone") },
            ]}
          />

          <TableActions
            canReset={hasFilters}
            onReset={resetFilters}
            onExport={handleExport}
            exportDisabled={filteredRows.length === 0}
          />

          <Button nativeButton={false} render={<Link href="/staff/create" />}>
            <Plus className="size-4" />
            {t("add")}
          </Button>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={pageItems}
        emptyMessage={t("noResults")}
        pagination={pagination}
      />
    </div>
  );
}
