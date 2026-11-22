
"use client";

import { useState } from "react";

import DataTable from "@/components/shared/data-table/data-table";
import useGetProduct from "@/features/product/hook/useGetProducts";
import { getProductColumns } from "@/features/product/columns";
import { useTranslations } from "next-intl";
import HeaderProduct from "@/features/product/components/header/header-prodect";
import Search from "@/features/product/components/search&create/search"
import useDeleteProduct from "@/features/product/hook/useDeleteProduct";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
export default function ProductsPage() {
  const [page, setPage] = useState(1);
  const deleteProduct = useDeleteProduct();
  const router = useRouter();
  const locale = useLocale();

  const { data, isPending, isError } = useGetProduct(page);

  const t = useTranslations("Products.columns");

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
      deleteProduct.mutate(product.id)
    },
    onShow: (product) => {
  router.push(`/${locale}/products/${product.id}/show-product`);
},
});

  if (isPending) return <p>Loading products...</p>;

  if (isError) return <p>Failed to load products.</p>;

  return (
    <main className="space-y-4 p-4">
    <HeaderProduct/>
    <Search/>
    <DataTable
      columns={columns}
      data={data?.data ?? []}
      pagination={{
        currentPage: page,
        lastPage: data?.meta.last_page ?? 1,
        total: data?.meta.total ?? 0,
        onPageChange: setPage,
      }}
    />
    </main>
  );
}
