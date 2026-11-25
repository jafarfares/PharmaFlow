"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

import HeaderManufacturer from "@/features/manufacturer/components/header/header";
import Search from "@/features/manufacturer/components/search&create/search";

import useGetManufacturer from "@/features/manufacturer/hook/useGetManufacturer";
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

  const [createOpen, setCreateOpen] = useState(false);

  const [manufacturerToDelete, setManufacturerToDelete] =
    useState<ManufacturerType | null>(null);

  const [manufacturerToEdit, setManufacturerToEdit] =
    useState<ManufacturerType | null>(null);

  const { data, isLoading, isError } = useGetManufacturer(page);

  const t = useTranslations("Manufacturer");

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

      <Search onAdd={() => setCreateOpen(true)} />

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
          data={data?.data ?? []}
          pagination={{
            currentPage: page,
            lastPage: data?.meta?.last_page ?? 1,
            total: data?.meta?.total ?? 0,
            onPageChange: setPage,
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
