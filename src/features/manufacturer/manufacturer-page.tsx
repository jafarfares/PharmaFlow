"use client";

import useDebouncedValue from "@/hooks/use-debounced-value";
import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";

import HeaderManufacturer from "@/features/manufacturer/components/header/header";
import Search from "@/features/manufacturer/components/search&create/search";

import useGetManufacturer from "@/features/manufacturer/hooks/useGetManufacturer";
import useManufacturerColumns from "@/features/manufacturer/column";
import EditManufacturerDialog from "./components/Dialog/edit-manufacturer-dialog";
import DataTable from "@/components/shared/data-table/data-table";
import Loading from "@/app/[locale]/loading";
import StaffError from "@/app/[locale]/error";

import type { Manufacturer as ManufacturerType } from "@/features/manufacturer/types/get-all-manufacturer";

import CreateManufacturerDialog from "./components/Dialog/post-manufacturer-dialog";
import DeleteManufacturerDialog from "./components/Dialog/delete-manufacturer";

export default function Manufacturer() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search.trim());

  const [createOpen, setCreateOpen] = useState(false);

  const [manufacturerToDelete, setManufacturerToDelete] =
    useState<ManufacturerType | null>(null);

  const [manufacturerToEdit, setManufacturerToEdit] =
    useState<ManufacturerType | null>(null);

  const { data, isLoading, isError } = useGetManufacturer(page, pageSize, debouncedSearch);

  const t = useTranslations("Manufacturer");

  const rows = useMemo(() => {
    const query = search.trim().toLowerCase();
    const all = data?.data ?? [];

    return query
      ? all.filter(
          (manufacturer) =>
            manufacturer.name.toLowerCase().includes(query) ||
            manufacturer.country.toLowerCase().includes(query),
        )
      : all;
  }, [data, search]);

  const handleEdit = (manufacturer: ManufacturerType) => {
    setManufacturerToEdit(manufacturer);
  };

  const handleDelete = (manufacturer: ManufacturerType) => {
    setManufacturerToDelete(manufacturer);
  };

  const columns = useManufacturerColumns({
    onEdit: handleEdit,
    onDelete: handleDelete,
  });

  return (
    <div className="space-y-4 p-4">
      <HeaderManufacturer />

      <Search
        onAdd={() => setCreateOpen(true)}
        search={search}
        onSearchChange={(value) => {
          setSearch(value);
          setPage(1);
        }}
      />

      <CreateManufacturerDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
      />

      <DeleteManufacturerDialog
        open={manufacturerToDelete !== null}
        onOpenChange={(open) => {
          if (!open) {
            setManufacturerToDelete(null);
          }
        }}
        manufacturer={manufacturerToDelete}
      />

      {isLoading ? (
        <Loading />
      ) : isError ? (
        <StaffError message={t("Failed to load manufacturers")} />
      ) : (
        <DataTable
          columns={columns}
          data={rows}
          pagination={{
            currentPage: page,
            lastPage: data?.meta?.last_page ?? 1,
            total: data?.meta?.total ?? 0,
            onPageChange: setPage,
          pageSize,
          onPageSizeChange: (size: number) => {
            setPageSize(size);
            setPage(1);
          },
          }}
        />
      )}

      <EditManufacturerDialog
        open={manufacturerToEdit !== null}
        onOpenChange={(open) => {
          if (!open) {
            setManufacturerToEdit(null);
          }
        }}
        manufacturer={manufacturerToEdit}
      />
    </div>
  );
}
