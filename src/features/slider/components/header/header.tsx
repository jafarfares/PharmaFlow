"use client";

import { Plus } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import {
  FilterSelect,
  TableActions,
} from "@/components/shared/data-table/table-toolbar";
import { SLIDER_STATUSES } from "@/features/slider/utils/slider-options";

interface HeaderSliderProps {
  onAdd: () => void;
  activeFilter: string;
  onActiveFilterChange: (value: string) => void;
  statusFilter: string;
  onStatusFilterChange: (value: string) => void;
  onResetFilters: () => void;
}

export default function HeaderSlider({
  onAdd,
  activeFilter,
  onActiveFilterChange,
  statusFilter,
  onStatusFilterChange,
  onResetFilters,
}: HeaderSliderProps) {
  const t = useTranslations("Slider");
  const tTable = useTranslations("Slider.table");
  const tOptions = useTranslations("Slider.options");

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="text-xl font-semibold">{t("Slider")}</h2>
        <p className="text-sm text-muted-foreground">
          {t("Manage your sliders")}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <FilterSelect
          value={activeFilter}
          onChange={onActiveFilterChange}
          ariaLabel={t("filters.active")}
          options={[
            { value: "all", label: t("filters.allActive") },
            { value: "1", label: tTable("activeYes") },
            { value: "0", label: tTable("activeNo") },
          ]}
        />

        <FilterSelect
          value={statusFilter}
          onChange={onStatusFilterChange}
          ariaLabel={t("filters.status")}
          options={[
            { value: "all", label: t("filters.allStatus") },
            ...Object.entries(SLIDER_STATUSES).map(([value, key]) => ({
              value,
              label: tOptions(`status.${key}`),
            })),
          ]}
        />

        <TableActions
          canReset={activeFilter !== "all" || statusFilter !== "all"}
          onReset={onResetFilters}
        />

        <Button type="button" onClick={onAdd} className="w-fit">
          <Plus className="size-4" />
          {t("Add Slider")}
        </Button>
      </div>
    </div>
  );
}
