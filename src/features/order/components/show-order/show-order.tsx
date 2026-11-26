"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import {
  ArrowLeft,
  CalendarDays,
  FileText,
  Globe,
  MapPin,
  Package,
  Pencil,
  Store,
  Trash2,
  User,
  UserCheck,
  Barcode,
} from "lucide-react";

import Loading from "@/app/[locale]/loading";
import Error from "@/app/[locale]/error";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import useGetOrderDetails from "@/features/order/hooks/useGetOrderDetails";
import useStatusLabel from "@/features/order/hooks/useStatusLabel";
import UpdateOrderDialog from "@/features/order/components/Dialog/update-order-dialog";
import DeleteOrderDialog from "@/features/order/components/Dialog/delete-order-dialog";
import {
  formatAmount,
  formatOrderDate,
  getOrderTotal,
} from "@/features/order/utils/order-utils";

export default function ShowOrder() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations("Orders.show order");
  const statusLabel = useStatusLabel();

  const orderId = Number(params.id);

  const { data: order, isPending, isError } = useGetOrderDetails(orderId);

  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  // Loading
  if (isPending && Number.isInteger(orderId) && orderId > 0) {
    return <Loading />;
  }

  // Error (also covers invalid ids, which never fetch)
  if (isError || !order) {
    return <Error message={t("Failed to load order information")} />;
  }

  const total = getOrderTotal(order);
  const { delivery } = order;
  const hasDelivery =
    delivery.country || delivery.latitude || delivery.longitude;

  return (
    <main className="mx-auto w-full max-w-7xl space-y-6 p-4 sm:p-6 lg:p-8">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {t("Order Details")}
          </h1>

          <p className="text-sm text-muted-foreground">
            {t("View complete information about this order")}
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <Button
            variant="outline"
            onClick={() => router.back()}
            className="w-full sm:w-fit"
          >
            <ArrowLeft className="me-2 size-4" />
            {t("Back")}
          </Button>

          <Button
            variant="outline"
            onClick={() => setEditOpen(true)}
            className="w-full sm:w-fit"
          >
            <Pencil className="me-2 size-4" />
            {t("Update")}
          </Button>

          <Button
            variant="outline"
            onClick={() => setDeleteOpen(true)}
            className="w-full sm:w-fit"
          >
            <Trash2 className="me-2 size-4" />
            {t("Delete")}
          </Button>
        </div>
      </div>

      {/* Order Overview */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="space-y-4">
            <div className="flex items-center gap-2">
              <Badge variant="default">{statusLabel(order.status)}</Badge>
            </div>

            <div className="space-y-2">
              <CardTitle className="text-2xl leading-relaxed sm:text-3xl">
                {order.code ?? `#${order.id}`}
              </CardTitle>

              <p className="text-sm text-muted-foreground">
                {formatOrderDate(order.created_at, locale)}
              </p>
            </div>
          </CardHeader>

          <CardContent className="space-y-5">
            <Separator />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <InfoItem
                icon={<Barcode />}
                label={t("Order Code")}
                value={order.code}
                fallback={t("Not provided")}
              />

              <InfoItem
                icon={<User />}
                label={t("Buyer")}
                value={order.buyer.name}
                fallback={t("Not provided")}
              />

              <InfoItem
                icon={<Store />}
                label={t("Seller")}
                value={order.seller.name}
                fallback={t("Not provided")}
              />

              <InfoItem
                icon={<UserCheck />}
                label={t("Placed By")}
                value={order.placed_by.name}
                fallback={t("Not provided")}
              />
            </div>
          </CardContent>
        </Card>

        {/* Delivery */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <MapPin className="size-5 text-muted-foreground" />
              {t("Delivery")}
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-5">
            {hasDelivery ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <InfoItem
                  icon={<Globe />}
                  label={t("Country")}
                  value={delivery.country}
                  fallback={t("Not provided")}
                />

                <InfoItem
                  icon={<MapPin />}
                  label={t("Latitude")}
                  value={delivery.latitude}
                  fallback={t("Not provided")}
                />

                <InfoItem
                  icon={<MapPin />}
                  label={t("Longitude")}
                  value={delivery.longitude}
                  fallback={t("Not provided")}
                />
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                {t("No delivery information available")}
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Ordered Products */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Package className="size-5 text-muted-foreground" />
            {t("Ordered Products")}
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          {order.items && order.items.length > 0 ? (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-start">{t("Product")}</TableHead>
                    <TableHead className="text-start">{t("Quantity")}</TableHead>
                    <TableHead className="text-start">{t("Unit Price")}</TableHead>
                    <TableHead className="text-start">{t("Subtotal")}</TableHead>
                    <TableHead className="text-start">{t("Notes")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {order.items.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">
                        {item.product.name}
                      </TableCell>
                      <TableCell>{item.quantity}</TableCell>
                      <TableCell>
                        {formatAmount(item.unit_price, locale)}
                      </TableCell>
                      <TableCell>
                        {formatAmount(item.subtotal, locale)}
                      </TableCell>
                      <TableCell>{item.notes ?? "—"}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              {t("This order has no items")}
            </p>
          )}

          {total !== null && (
            <div className="flex items-center justify-end gap-3 text-base font-semibold">
              <span>{t("Total")}</span>
              <span>{formatAmount(total, locale)}</span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Notes */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <FileText className="size-5 text-muted-foreground" />
            {t("Order Notes")}
          </CardTitle>
        </CardHeader>

        <CardContent>
          <p className="whitespace-pre-wrap text-sm leading-7 text-muted-foreground">
            {order.notes || t("No notes available")}
          </p>
        </CardContent>
      </Card>

      {/* Additional Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <CalendarDays className="size-5 text-muted-foreground" />
            {t("Additional Information")}
          </CardTitle>
        </CardHeader>

        <CardContent className="grid gap-5 sm:grid-cols-2">
          <InfoItem
            icon={<CalendarDays />}
            label={t("Created At")}
            value={formatOrderDate(order.created_at, locale)}
            fallback={t("Not provided")}
          />

          <InfoItem
            icon={<CalendarDays />}
            label={t("Last Updated")}
            value={formatOrderDate(order.updated_at, locale)}
            fallback={t("Not provided")}
          />
        </CardContent>
      </Card>

      {editOpen && (
        <UpdateOrderDialog open onOpenChange={setEditOpen} order={order} />
      )}

      <DeleteOrderDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        order={order}
        onDeleted={() => router.push(`/${locale}/orders`)}
      />
    </main>
  );
}

// Reusable information component
function InfoItem({
  icon,
  label,
  value,
  fallback,
}: {
  icon: React.ReactNode;
  label: string;
  value?: string | number | null;
  fallback: string;
}) {
  return (
    <div className="flex min-w-0 items-start gap-3">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
        {icon}
      </div>

      <div className="min-w-0 space-y-1">
        <p className="text-xs font-medium text-muted-foreground">{label}</p>

        <p className="break-words text-sm font-semibold">{value || fallback}</p>
      </div>
    </div>
  );
}
