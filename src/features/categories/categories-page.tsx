"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";

import useDebouncedValue from "@/hooks/use-debounced-value";
import DataTable from "@/components/shared/data-table/data-table";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import useGetCategories from "@/features/categories/hooks/useGetCategories";
import useCategoriesColumns from "@/features/categories/columns";
import type { Category } from "@/features/categories/types/get-categories-type";
import HeaderCategories from "@/features/categories/components/header/header-categories";
import Search from "@/features/categories/components/search&create/search-categories";
import useDeleteCategories from "@/features/categories/hooks/useDeleteCategories";
import UpdateCategoryDialog from "@/features/categories/components/Dialog/update-category-dialog";
import StaffError from "@/app/[locale]/error";
import Loading from "@/app/[locale]/loading";

export default function Categories() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search.trim());
  const [categoryToDelete, setCategoryToDelete] = useState<Category | null>(
    null,
  );
  const [updateOpen, setUpdateOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null,
  );

  const t = useTranslations("Categories");
  const tDelete = useTranslations("CategoryDelete");

  const { mutate: deleteCategory, isPending: isDeleting } =
    useDeleteCategories();
  const { data, isLoading, isError } = useGetCategories(
    page,
    pageSize,
    debouncedSearch,
  );

  // The server filters by `search`; this keeps the typed text responsive
  // while the debounced request is in flight.
  const rows = useMemo(() => {
    const query = search.trim().toLowerCase();
    const all = data?.data ?? [];

    return query
      ? all.filter((category) => category.name.toLowerCase().includes(query))
      : all;
  }, [data, search]);

  const handleEdit = (category: Category) => {
    setSelectedCategory(category);
    setUpdateOpen(true);
  };

  const confirmDelete = () => {
    if (!categoryToDelete) return;

    deleteCategory(categoryToDelete.id, {
      onSuccess: () => setCategoryToDelete(null),
    });
  };

  const columns = useCategoriesColumns({
    onEdit: handleEdit,
    onDelete: setCategoryToDelete,
  });

  if (isLoading) return <Loading />;
  if (isError) return <StaffError message={t("This data is not available")} />;

  return (
    <div className="space-y-4 p-4">
      <HeaderCategories />
      <Search
        search={search}
        onSearchChange={(value) => {
          setSearch(value);
          setPage(1);
        }}
      />

      <UpdateCategoryDialog
        open={updateOpen}
        onOpenChange={setUpdateOpen}
        category={selectedCategory}
      />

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

      <Dialog
        open={categoryToDelete !== null}
        onOpenChange={(open) => {
          if (!open && !isDeleting) setCategoryToDelete(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{tDelete("title")}</DialogTitle>
            <DialogDescription>
              {tDelete("description", { name: categoryToDelete?.name ?? "" })}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={isDeleting}
              onClick={() => setCategoryToDelete(null)}
            >
              {tDelete("cancel")}
            </Button>
            <Button
              type="button"
              variant="destructive"
              disabled={isDeleting}
              onClick={confirmDelete}
            >
              {isDeleting ? tDelete("deleting") : tDelete("delete")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
