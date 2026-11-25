"use client";

import { type ColumnDef, useTable } from "@tanstack/react-table";

import { dataTableFeatures } from "./data-table-features";
import { useLocale } from "next-intl";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

// interface DataTableProps<TData extends { id: string | number }> {
//   columns: ColumnDef<typeof dataTableFeatures, TData>[];
//   data: TData[];
interface DataTableProps<TData extends { id: string | number }> {
  columns: ColumnDef<typeof dataTableFeatures, TData>[];
  data: TData[];


  pagination?: {
    currentPage: number;
    lastPage: number;
    total: number;
    onPageChange: (page: number) => void;
  };
}

export default function DataTable<TData extends { id: string | number }>({
  columns,
  data,
  pagination,
}: DataTableProps<TData>) {
  const locale = useLocale();
  const isRTL = locale === "ar";

  // const table = useTable<typeof dataTableFeatures, TData>({
  const table = useTable<typeof dataTableFeatures, TData>({
    features: dataTableFeatures,
    data,
    columns,
    enableRowSelection: true,
    getRowId: (row) => String(row.id),
  });

  return (
    <div className="w-full space-y-4">
      {/* Table */}
      <div className="rounded-md border">
        
        <Table >
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead
                    
                    dir={isRTL ? "rtl" : "ltr"}
                    className="px-5 py-4 whitespace-nowrap  text-start !pr-5"
                    key={header.id}
                  >
                    {header.isPlaceholder ? null : (
                      <table.FlexRender header={header} />
                    )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody className="">
            {table.getRowModel().rows.length > 0 ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() ? "selected" : undefined}
                >
                  {row.getAllCells().map((cell) => (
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
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        
      </div>

      {/* Pagination */}
      {pagination && (
        <div className="flex flex-col gap-4 px-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm text-muted-foreground">
            {pagination.total} total row(s)
          </div>

          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <p className="text-sm font-medium">
              Page {pagination.currentPage} of {pagination.lastPage}
            </p>

            <div className={`flex items-center gap-2 ${isRTL ? "flex-row-reverse" : ""}`}>
              
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                disabled={pagination.currentPage <= 1}
                onClick={() =>
                  pagination.onPageChange(pagination.currentPage - 1)
                }
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>

              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                disabled={pagination.currentPage >= pagination.lastPage}
                onClick={() =>
                  pagination.onPageChange(pagination.currentPage + 1)
                }
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
