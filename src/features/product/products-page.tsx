
"use client";

import { useMemo, useState } from "react";
import useDebouncedValue from "@/hooks/use-debounced-value";

import DataTable from "@/components/shared/data-table/data-table";
import useGetProduct from "@/features/product/hooks/useGetProducts";
import { getProductColumns } from "@/features/product/columns";
import { useTranslations } from "next-intl";
import Loading from "@/app/[locale]/loading";
import StaffError from "@/app/[locale]/error";
import HeaderProduct from "@/features/product/components/header/header-prodect";
import Search from "@/features/product/components/search&create/search"
import useDeleteProduct from "@/features/product/hooks/useDeleteProduct";
import { useRouter } from "next/navigation";
import ConfirmDeleteDialog from "@/components/shared/confirm-dialog";
import type { Product } from "@/features/product/types/get-all-products-type";
import { useLocale } from "next-intl";
export default function ProductsPage() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebouncedValue(search.trim());
  const [status, setStatus] = useState("all");
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const deleteProduct = useDeleteProduct();
  const router = useRouter();
  const locale = useLocale();

  const { data, isPending, isError } = useGetProduct(page, pageSize, debouncedSearch);

  const t = useTranslations("Products.columns");
  const tl = useTranslations("ProductsPage");

  const columns = getProductColumns({
    labels: {
      id: t("id"), name: t("name"), sku: t("sku"),
      scientificName: t("scientificName"), brandName: t("brandName"),
      compound: t("compound"), dosage: t("dosage"), dosageForm: t("dosageForm"),
      category: t("category"), manufacturer: t("manufacturer"), status: t("status"),
      active: t("active"), inactive: t("inactive"), actions: t("actions"),
      selectAll: t("selectAll"), selectRow: t("selectRow"), edit: t("edit"), delete: t("delete"),
    },
    onEdit: (product) => {
      router.push(`/${locale}/products/${product.id}/edit`);
    },
    onDelete: (product) => {
      setProductToDelete(product);
    },
    onShow: (product) => {
  router.push(`/${locale}/products/${product.id}/show-product`);
},
});

  const rows = useMemo(() => {
    const query = search.trim().toLowerCase();

    return (data?.data ?? []).filter((product) => {
      const matchesSearch =
        !query ||
        [product.name, product.scientific_name, product.brand_name, product.sku]
          .filter(Boolean)
          .some((value) => String(value).toLowerCase().includes(query));
      const matchesStatus =
        status === "all" ||
        (status === "active" ? product.is_active : !product.is_active);

      return matchesSearch && matchesStatus;
    });
  }, [data, search, status]);

  if (isPending) return <Loading />;

  if (isError) return <StaffError message={tl("loadFailed")} />;

  return (
    <main className="space-y-4 p-4">
    <HeaderProduct/>
    <Search
      search={search}
      onSearchChange={(value) => {
          setSearch(value);
          setPage(1);
        }}
      status={status}
      onStatusChange={setStatus}
    />
    <DataTable
      columns={columns}
      data={rows}
      pagination={{
        currentPage: page,
        lastPage: data?.meta.last_page ?? 1,
        total: data?.meta.total ?? 0,
        onPageChange: setPage,
          pageSize,
          onPageSizeChange: (size: number) => {
            setPageSize(size);
            setPage(1);
          },
      }}
    />
      <ConfirmDeleteDialog
        open={productToDelete !== null}
        onOpenChange={(open) => {
          if (!open) setProductToDelete(null);
        }}
        name={productToDelete?.name}
        isPending={deleteProduct.isPending}
        onConfirm={() => {
          if (!productToDelete) return;
          deleteProduct.mutate(productToDelete.id, {
            onSettled: () => setProductToDelete(null),
          });
        }}
      />
    </main>
  );
}
