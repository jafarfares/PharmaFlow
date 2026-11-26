"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";

import HeaderSlider from "@/features/slider/components/header/header";
import SliderFormDialog from "@/features/slider/components/Dialog/slider-form-dialog";
import DeleteSliderDialog from "@/features/slider/components/Dialog/delete-slider-dialog";
import useGetSliders from "@/features/slider/hooks/useGetSliders";
import useSliderColumns from "@/features/slider/column";
import DataTable from "@/components/shared/data-table/data-table";
import Loading from "@/app/[locale]/loading";
import StaffError from "@/app/[locale]/error";

import type { Slider as SliderType } from "@/features/slider/types/get-all-sliders";

export default function Slider() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [activeFilter, setActiveFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const [formOpen, setFormOpen] = useState(false);
  const [sliderToEdit, setSliderToEdit] = useState<SliderType | null>(null);
  const [sliderToDelete, setSliderToDelete] = useState<SliderType | null>(null);

  const { data, isLoading, isError } = useGetSliders(page, pageSize, {
    is_active: activeFilter === "all" ? undefined : Number(activeFilter),
    status: statusFilter === "all" ? undefined : Number(statusFilter),
  });

  // Also filter the loaded rows, so the filters work even if the API ignores them.
  const rows = useMemo(
    () =>
      (data?.data ?? []).filter(
        (slider) =>
          (activeFilter === "all" || Number(slider.is_active) === Number(activeFilter)) &&
          (statusFilter === "all" || Number(slider.status) === Number(statusFilter))
      ),
    [data, activeFilter, statusFilter]
  );

  const t = useTranslations("Slider");

  const columns = useSliderColumns({
    onEdit: (slider) => {
      setSliderToEdit(slider);
      setFormOpen(true);
    },
    onDelete: setSliderToDelete,
  });

  return (
    <div className="space-y-4 p-4">
      <HeaderSlider
        onAdd={() => {
          setSliderToEdit(null);
          setFormOpen(true);
        }}
        activeFilter={activeFilter}
        onActiveFilterChange={(value) => {
          setActiveFilter(value);
          setPage(1);
        }}
        statusFilter={statusFilter}
        onStatusFilterChange={(value) => {
          setStatusFilter(value);
          setPage(1);
        }}
        onResetFilters={() => {
          setActiveFilter("all");
          setStatusFilter("all");
          setPage(1);
        }}
      />

      <SliderFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        slider={sliderToEdit}
      />

      <DeleteSliderDialog
        open={sliderToDelete !== null}
        onOpenChange={(open) => {
          if (!open) {
            setSliderToDelete(null);
          }
        }}
        slider={sliderToDelete}
      />

      {isLoading ? (
        <Loading />
      ) : isError ? (
        <StaffError message={t("Failed to load sliders")} />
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
    </div>
  );
}
