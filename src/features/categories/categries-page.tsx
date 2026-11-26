"use client";

import { useMemo, useState } from "react";
import { useLocale } from "next-intl";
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
import { toast } from "@/components/ui/toast";
import useGetCategories from "@/features/categories/hook/useGetCategories";
import useCategoriesColumns from "@/features/categories/columns";
import type { Category } from "@/features/categories/types/get-categories-type";
import HeaderCategories from "@/features/categories/components/header/header-categories";
import Search from "@/features/categories/components/search&create/search-categories";
import useDeleteCategories from "./hook/useDeleteCategories";
import UpdateCategoryDialog from "@/features/categories/components/Dialog/update-category-dialog";
import StaffError from "@/app/[locale]/error";
import Loading from "@/app/[locale]/loading";
import { useTranslations } from "next-intl";

export default function Categories() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");
  const [categoryToDelete, setCategoryToDelete] = useState<Category | null>(
    null,
  );

  const locale = useLocale();
  const isArabic = locale === "ar";
  const t = useTranslations("Categories");

  const { mutate: deleteCategory, isPending: isDeleting } =
    useDeleteCategories();
  const { data, isLoading, isError } = useGetCategories(page, pageSize);

  const rows = useMemo(() => {
    const query = search.trim().toLowerCase();
    const all = data?.data ?? [];

    return query
      ? all.filter((category) => category.name.toLowerCase().includes(query))
      : all;
  }, [data, search]);

  const [updateOpen, setUpdateOpen] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null,
  );

  const handleEdit = (category: Category) => {
    setSelectedCategory(category);
    setUpdateOpen(true);
  };
  const handleDelete = (category: Category) => {
    setCategoryToDelete(category);
  };

  const confirmDelete = () => {
    if (!categoryToDelete) return;

    deleteCategory(categoryToDelete.id, {
      onSuccess: () => {
        toast.add({
          type: "success",
          description: isArabic
            ? "تم الحذف بنجاح"
            : "Category deleted successfully.",
          priority: "high",
        });
        setCategoryToDelete(null);
      },
      onError: () => {
        toast.add({
          type: "error",
          description: isArabic
            ? "لم يتم الحذف"
            : "Category could not be deleted.",
          priority: "high",
        });
      },
    });
  };

  const columns = useCategoriesColumns({
    onEdit: handleEdit,
    onDelete: handleDelete,
  });

  if (isLoading) return <Loading />;
  if (isError) return <StaffError message={t("This data is not available")} />;

  return (
    <div className="space-y-4 p-4">
      <HeaderCategories />
      <Search search={search} onSearchChange={setSearch} />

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
            <DialogTitle>
              {isArabic ? "تأكيد الحذف" : "Confirm deletion"}
            </DialogTitle>
            <DialogDescription>
              {isArabic
                ? `هل انت متاكد انك تريد حذ العنصر"${categoryToDelete?.name ?? ""}" من الجدول`
                : `Are you sure you want to delete "${categoryToDelete?.name ?? ""}"?`}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={isDeleting}
              onClick={() => setCategoryToDelete(null)}
            >
              {isArabic ? "الغاء" : "Cancel"}
            </Button>
            <Button
              type="button"
              variant="destructive"
              disabled={isDeleting}
              onClick={confirmDelete}
            >
              {isDeleting
                ? isArabic
                  ? "جاري الحذف..."
                  : "Deleting..."
                : isArabic
                  ? "حذف"
                  : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
