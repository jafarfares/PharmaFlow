"use client";

import { type ColumnDef, useTable } from "@tanstack/react-table";
import { useLocale, useTranslations } from "next-intl";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Columns3,
} from "lucide-react";

import { dataTableFeatures } from "./data-table-features";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const PAGE_SIZE_OPTIONS = [5, 10, 15, 20, 50];

interface DataTableProps<TData extends { id: string | number }> {
  columns: ColumnDef<typeof dataTableFeatures, TData>[];
  data: TData[];
  /** Show the "Columns" visibility menu (default true). */
  enableColumnToggle?: boolean;
  /** Message shown when there are no rows. Defaults to the translated "No results". */
  emptyMessage?: string;
  onRowClick?: (row: TData) => void;
  pagination?: {
    currentPage: number;
    lastPage: number;
    total: number;
    onPageChange: (page: number) => void;
    pageSize?: number;
    onPageSizeChange?: (size: number) => void;
  };
}

export default function DataTable<TData extends { id: string | number }>({
  columns,
  data,
  enableColumnToggle = true,
  emptyMessage,
  onRowClick,
  pagination,
}: DataTableProps<TData>) {
  const locale = useLocale();
  const isRTL = locale === "ar";
  const t = useTranslations("DataTable");

  const table = useTable<typeof dataTableFeatures, TData>({
    features: dataTableFeatures,
    data,
    columns,
    enableRowSelection: true,
    getRowId: (row) => String(row.id),
  });

  const hideableColumns = table
    .getAllLeafColumns()
    .filter(
      (column) =>
        column.getCanHide() &&
        typeof column.columnDef.header === "string" &&
        column.columnDef.header !== "",
    );

  const selectedCount = table.getSelectedRowIds().length;

  return (
    <div className="w-full space-y-4">
      {enableColumnToggle && hideableColumns.length > 0 && (
        <div className="flex justify-end">
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button variant="outline" size="sm" />}
            >
              <Columns3 className="size-4" />
              {t("columns")}
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-44">
              <DropdownMenuGroup>
                <DropdownMenuLabel>{t("toggleColumns")}</DropdownMenuLabel>
                {hideableColumns.map((column) => (
                  <DropdownMenuCheckboxItem
                    key={column.id}
                    checked={column.getIsVisible()}
                    onCheckedChange={(value) => column.toggleVisibility(!!value)}
                  >
                    {column.columnDef.header as string}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )}

      {/* Table */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  const isUtilityColumn =
                    header.column.id === "actions" ||
                    header.column.id === "select" ||
                    header.column.columnDef.header === "";
                  const canSort = !isUtilityColumn && header.column.getCanSort();
                  const sorted = header.column.getIsSorted();
                  const SortIcon =
                    sorted === "asc"
                      ? ArrowUp
                      : sorted === "desc"
                        ? ArrowDown
                        : ArrowUpDown;

                  return (
                    <TableHead
                      dir={isRTL ? "rtl" : "ltr"}
                      className="px-5 py-4 whitespace-nowrap text-start !pr-5"
                      key={header.id}
                      aria-sort={
                        sorted === "asc"
                          ? "ascending"
                          : sorted === "desc"
                            ? "descending"
                            : undefined
                      }
                    >
                      {header.isPlaceholder ? null : canSort ? (
                        <button
                          type="button"
                          className="inline-flex items-center gap-1.5 hover:text-foreground"
                          onClick={header.column.getToggleSortingHandler()}
                          title={t("sort")}
                        >
                          <table.FlexRender header={header} />
                          <SortIcon
                            className={`size-3.5 ${sorted ? "" : "text-muted-foreground/60"}`}
                          />
                        </button>
                      ) : (
                        <table.FlexRender header={header} />
                      )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody>
            {table.getRowModel().rows.length > 0 ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() ? "selected" : undefined}
                  className={onRowClick ? "cursor-pointer" : undefined}
                  onClick={
                    onRowClick
                      ? (event) => {
                          const target = event.target;
                          if (
                            target instanceof Element &&
                            target.closest("button, a, [role='checkbox']")
                          ) {
                            return;
                          }
                          onRowClick(row.original);
                        }
                      : undefined
                  }
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      className="px-5 py-4 whitespace-nowrap !pr-5"
                      key={cell.id}
                    >
                      <table.FlexRender cell={cell} />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={
                    table.getVisibleLeafColumns().length || columns.length
                  }
                  className="h-24 text-center"
                >
                  {emptyMessage ?? t("noResults")}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Footer */}
      {pagination && (
        <div className="flex flex-col gap-4 px-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span>{t("totalRows", { count: pagination.total })}</span>
            {selectedCount > 0 && (
              <span>
                {t("selectedRows", {
                  selected: selectedCount,
                  total: data.length,
                })}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
            {pagination.onPageSizeChange && pagination.pageSize && (
              <label className="flex items-center gap-2 text-sm text-muted-foreground">
                {t("rowsPerPage")}
                <select
                  className="h-8 rounded-md border bg-background px-2 text-sm"
                  value={pagination.pageSize}
                  onChange={(event) =>
                    pagination.onPageSizeChange?.(Number(event.target.value))
                  }
                >
                  {PAGE_SIZE_OPTIONS.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </label>
            )}

            <p className="text-sm font-medium">
              {t("pageOf", {
                page: pagination.currentPage,
                pages: pagination.lastPage,
              })}
            </p>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                aria-label={t("previous")}
                disabled={pagination.currentPage <= 1}
                onClick={() =>
                  pagination.onPageChange(pagination.currentPage - 1)
                }
              >
                {isRTL ? (
                  <ChevronRight className="h-4 w-4" />
                ) : (
                  <ChevronLeft className="h-4 w-4" />
                )}
              </Button>

              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                aria-label={t("next")}
                disabled={pagination.currentPage >= pagination.lastPage}
                onClick={() =>
                  pagination.onPageChange(pagination.currentPage + 1)
                }
              >
                {isRTL ? (
                  <ChevronLeft className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
