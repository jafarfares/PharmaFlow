"use client";

import { useMemo, useState } from "react";
import { useGetRoles } from "@/features/roles/hooks/useGetRoles";
import { useDeleteRole } from "@/features/roles/hooks/useDeleteRole";
import { useRouter } from "next/navigation";
import {
  columnFilteringFeature,
  columnVisibilityFeature,
  createFilteredRowModel,
  flexRender,
  globalFilteringFeature,
  rowSelectionFeature,
  tableFeatures,
  useTable,
  type ColumnDef,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";

import { Pencil, Trash2, ShieldCheck, Shield } from "lucide-react";

import { HeadButton } from "@/features/roles/components/header/head-button";
import { HeadText } from "@/features/roles/components/header/head-text";
import SearchRools from "@/features/roles/components/Search/search-roles";
import { ButtonPagination } from "@/features/roles/components/Pagination/button-pagination";
import { PerPage } from "@/features/roles/components/Pagination/per-page";

import type { Role } from "@/features/roles/types/role.type";

// Table features
const features = tableFeatures({
  columnFilteringFeature,
  globalFilteringFeature,
  rowSelectionFeature,
  columnVisibilityFeature,
  filteredRowModel: createFilteredRowModel(),
});

// Table Component
export function RolesTable() {
  
  const router = useRouter();

  const {
    mutate: deleteRole,
    isPending: isDeleting,
    variables: deletingVariables,
  } = useDeleteRole();

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [rowSelection, setRowSelection] = useState({});
  const [globalFilter, setGlobalFilter] = useState("");

  const {
    data: rolesResponse,
    isPending,
    isError,
    error,
  } = useGetRoles(page, pageSize);

  // Data from API
  const data = rolesResponse?.data ?? [];

  // Columns
  const columns = useMemo<ColumnDef<typeof features, Role>[]>(
    () => [
      {
        id: "select",
        header: ({ table }) => (
          <Checkbox
            checked={
              table.getIsAllPageRowsSelected() ||
              table.getIsSomePageRowsSelected()
            }
            onCheckedChange={(value) =>
              table.toggleAllPageRowsSelected(!!value)
            }
            aria-label="Select all"
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={(value) => row.toggleSelected(!!value)}
            aria-label="Select row"
          />
        ),
        enableHiding: false,
      },
      {
        accessorKey: "id",
        header: "ID",
        cell: ({ row }) => (
          <span className="font-mono text-muted-foreground">
            #{row.original.id}
          </span>
        ),
      },
      {
        accessorKey: "name",
        header: "Role Name",
        cell: ({ row }) => (
          <div className="flex items-center gap-2 font-medium">
            {row.original.is_admin ? (
              <ShieldCheck className="size-4 text-primary" />
            ) : (
              <Shield className="size-4 text-muted-foreground" />
            )}
            {row.original.name}
          </div>
        ),
      },
      {
        accessorKey: "organizationable_type",
        header: "Organization",
        cell: ({ row }) => (
          <div className="flex flex-col">
            <span className="capitalize">
              {row.original.organizationable_type}
            </span>
            <span className="text-xs text-muted-foreground">
              ID: {row.original.organizationable_id}
            </span>
          </div>
        ),
      },
      {
        accessorKey: "is_admin",
        header: "Admin",
        cell: ({ row }) =>
          row.original.is_admin ? (
            <Badge>Admin</Badge>
          ) : (
            <Badge variant="secondary">Standard</Badge>
          ),
      },
      {
        accessorKey: "permissions",
        header: "Permissions",
        cell: ({ row }) => {
          const permissions = row.original.permissions ?? [];

          return (
            <div className="flex items-center gap-2">
              <Badge variant="outline">{permissions.length} Permissions</Badge>
            </div>
          );
        },
      },
      {
        accessorKey: "created_at",
        header: "Created At",
        cell: ({ row }) =>
          new Intl.DateTimeFormat("en", {
            year: "numeric",
            month: "short",
            day: "numeric",
          }).format(new Date(row.original.created_at)),
      },
      {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => {
          const role = row.original;

          return (
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                aria-label={`Edit ${role.name}`}
                // onClick={() => console.log("Edit role:", role.id)}
                onClick={() => router.push(`/roles/edit/${role.id}`)}
              >
                <Pencil className="size-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label={`Delete ${role.name}`}
                disabled={isDeleting && deletingVariables?.id === role.id}
                onClick={() => deleteRole({ id: role.id })}
              >
                <Trash2 className="size-4 text-destructive" />
              </Button>
            </div>
          );
        },
      },
    ],
    [deleteRole, isDeleting, deletingVariables],
  );

  // Table instance
  const table = useTable({
    features,
    data,
    columns,
    state: {
      rowSelection,
      globalFilter,
    },
    onRowSelectionChange: setRowSelection,
    onGlobalFilterChange: setGlobalFilter,
    getRowId: (row) => String(row.id),
  });

  // Selected rows count
  const selectedCount = Object.values(rowSelection).filter(Boolean).length;

  return (
    <div className="space-y-4 p-4">
      {/* Header */}
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <HeadText />

        <HeadButton />
      </header>

      {/* Search */}
      <SearchRools
        globalFilter={globalFilter}
        setGlobalFilter={setGlobalFilter}
        selectedCount={selectedCount}
        data={data}
      />

      {/* Table */}
      <div className="overflow-hidden rounded-md border">
        <Table className="w-full">
          <TableHeader >
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody>
            {isPending ? (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center "
                >
                  Loading roles...
                </TableCell>
              </TableRow>
            ) : isError ? (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center text-destructive"
                >
                  {error instanceof Error
                    ? error.message
                    : "Failed to load roles."}
                </TableCell>
              </TableRow>
            ) : table.getRowModel().rows.length > 0 ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                  className="cursor-pointer"
                  onClick={(event) => {
                    const target = event.target;
                    if (
                      target instanceof Element &&
                      target.closest("button, [role='checkbox']")
                    ) {
                      return;
                    }

                    router.push(`/roles/show-role/${row.original.id}`);
                  }}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center "
                >
                  No results found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <PerPage
          pageSize={pageSize}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setPage(1);
          }}
        />

        <ButtonPagination
          currentPage={rolesResponse?.current_page ?? 1}
          lastPage={rolesResponse?.last_page ?? 1}
          onPageChange={setPage}
        />
      </div>
    </div>
  );
}
