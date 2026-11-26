"use client";

import { useState } from "react";
import { Download, RotateCcw, SearchIcon, X } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const selectClass =
  "h-9 rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring";

interface TableSearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}

export function TableSearchInput({
  value,
  onChange,
  placeholder,
}: TableSearchInputProps) {
  const t = useTranslations("DataTable");

  return (
    <div className="relative w-full sm:max-w-sm">
      <SearchIcon className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="ps-9 pe-9"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label={t("clearSearch")}
          className="absolute end-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-foreground"
        >
          <X className="size-4" />
        </button>
      )}
    </div>
  );
}

interface FilterSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  ariaLabel: string;
}

export function FilterSelect({
  value,
  onChange,
  options,
  ariaLabel,
}: FilterSelectProps) {
  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      aria-label={ariaLabel}
      className={selectClass}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

interface TableActionsProps {
  /** Show the "Reset filters" button. */
  canReset: boolean;
  onReset: () => void;
  onExport?: () => void;
  exportDisabled?: boolean;
}

export function TableActions({
  canReset,
  onReset,
  onExport,
  exportDisabled,
}: TableActionsProps) {
  const t = useTranslations("DataTable");

  return (
    <>
      {canReset && (
        <Button type="button" variant="ghost" size="sm" onClick={onReset}>
          <RotateCcw className="size-4" />
          {t("resetFilters")}
        </Button>
      )}
      {onExport && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onExport}
          disabled={exportDisabled}
        >
          <Download className="size-4" />
          {t("exportCsv")}
        </Button>
      )}
    </>
  );
}

/** Client-side pagination over an already filtered list. */
export function useClientPagination<T>(items: T[], initialPageSize = 10) {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSizeState] = useState(initialPageSize);

  const lastPage = Math.max(1, Math.ceil(items.length / pageSize));
  const currentPage = Math.min(page, lastPage);
  const pageItems = items.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  return {
    pageItems,
    pagination: {
      currentPage,
      lastPage,
      total: items.length,
      onPageChange: setPage,
      pageSize,
      onPageSizeChange: (size: number) => {
        setPageSizeState(size);
        setPage(1);
      },
    },
    resetPage: () => setPage(1),
  };
}

/** Downloads rows as a UTF-8 CSV (with BOM so Excel reads Arabic correctly). */
export function exportToCsv(
  filename: string,
  headers: string[],
  rows: (string | number | boolean | null | undefined)[][],
) {
  const escape = (value: string | number | boolean | null | undefined) => {
    const text = value === null || value === undefined ? "" : String(value);
    return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };

  const csv = [headers, ...rows]
    .map((row) => row.map(escape).join(","))
    .join("\r\n");

  const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
