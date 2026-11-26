"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

import DataTable from "@/components/shared/data-table/data-table";
import Loading from "@/app/[locale]/loading";
import StaffError from "@/app/[locale]/error";

import HeaderOrders from "@/features/order/components/header/header";
import Search from "@/features/order/components/search&create/search";
import DeleteOrderDialog from "@/features/order/components/Dialog/delete-order-dialog";
import UpdateOrderDialog from "@/features/order/components/Dialog/update-order-dialog";
import { getOrderColumns } from "@/features/order/columns";
import useGetOrders from "@/features/order/hooks/useGetOrders";
import useStatusLabel from "@/features/order/hooks/useStatusLabel";
import type { Order } from "@/features/order/types/order";

export default function Orders() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [status, setStatus] = useState("all");
  const [search, setSearch] = useState("");
  const [orderToDelete, setOrderToDelete] = useState<Order | null>(null);
  const [orderToEdit, setOrderToEdit] = useState<Order | null>(null);

  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations("Orders");
  const tc = useTranslations("Orders.columns");
  const statusLabel = useStatusLabel();

  const { data, isPending, isError } = useGetOrders({
    page,
    per_page: pageSize,
    status: status === "all" ? undefined : Number(status),
  });

  const columns = getOrderColumns({
    locale,
    labels: {
      id: tc("id"),
      code: tc("code"),
      buyer: tc("buyer"),
      seller: tc("seller"),
      placedBy: tc("placedBy"),
      total: tc("total"),
      status: tc("status"),
      createdAt: tc("createdAt"),
      selectAll: tc("selectAll"),
      selectRow: tc("selectRow"),
      edit: tc("edit"),
      delete: tc("delete"),
      statusLabel,
    },
    onEdit: setOrderToEdit,
    onDelete: setOrderToDelete,
    onShow: (order) => router.push(`/${locale}/orders/${order.id}`),
  });

  // The API has no search parameter, so search filters the loaded rows.
  const rows = useMemo(() => {
    const all = data?.data ?? [];
    const term = search.trim().toLowerCase();
    if (!term) return all;
    return all.filter((order) =>
      [order.code, order.buyer?.name, order.seller?.name, order.placed_by?.name]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(term))
    );
  }, [data, search]);

  if (isPending) return <Loading />;

  if (isError) return <StaffError message={t("loadError")} />;

  return (
    <main className="space-y-4 p-4">
      <HeaderOrders />
      <Search
        search={search}
        onSearchChange={setSearch}
        status={status}
        onStatusChange={(value) => {
          setStatus(value);
          setPage(1);
        }}
      />

      <DeleteOrderDialog
        open={orderToDelete !== null}
        onOpenChange={(open) => {
          if (!open) setOrderToDelete(null);
        }}
        order={orderToDelete}
      />

      {orderToEdit && (
        <UpdateOrderDialog
          open
          onOpenChange={(open) => {
            if (!open) setOrderToEdit(null);
          }}
          order={orderToEdit}
        />
      )}

      <DataTable
        columns={columns}
        data={rows}
        pagination={{
          currentPage: page,
          lastPage: data?.meta?.last_page ?? 1,
          total: data?.meta?.total ?? rows.length,
          onPageChange: setPage,
          pageSize,
          onPageSizeChange: (size: number) => {
            setPageSize(size);
            setPage(1);
          },
        }}
      />
    </main>
  );
}
