"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import useCreateOrder from "@/features/order/hook/useCreateOrder";
import {
  usePlacedByOptions,
  useSellerOptions,
} from "@/features/order/hook/useOrderLookups";
import { getApiErrorMessage } from "@/features/order/utils/order-utils";
import type { CreateOrderPayload } from "@/features/order/types/create-order";
import type { SellerType } from "@/features/order/types/order-lookups";

interface ItemForm {
  inventory_id: string;
  quantity: string;
  notes: string;
}

const emptyItem: ItemForm = { inventory_id: "", quantity: "1", notes: "" };

const selectClass =
  "h-9 w-full rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring";

const optionalNumber = (value: string) =>
  value.trim() === "" ? null : Number(value);

export default function CreateOrderForm() {
  const t = useTranslations("Orders.create");
  const router = useRouter();
  const locale = useLocale();
  const createOrder = useCreateOrder();

  const [placedBy, setPlacedBy] = useState("");
  const [sellerType, setSellerType] = useState<SellerType>("supplier");
  const [sellerId, setSellerId] = useState("");
  const [country, setCountry] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [notes, setNotes] = useState("");
  const [items, setItems] = useState<ItemForm[]>([{ ...emptyItem }]);

  const placedByQuery = usePlacedByOptions();
  const sellersQuery = useSellerOptions(sellerType);

  // One key per form instance, so a retried submit cannot create a duplicate.
  const [idempotencyKey] = useState(() => crypto.randomUUID());

  const updateItem = (index: number, patch: Partial<ItemForm>) =>
    setItems((prev) =>
      prev.map((item, i) => (i === index ? { ...item, ...patch } : item))
    );

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const payload: CreateOrderPayload = {
      placed_by: Number(placedBy),
      seller_type: sellerType,
      seller_id: Number(sellerId),
      idempotency_key: idempotencyKey,
      delivery_country: country.trim() || null,
      latitude: optionalNumber(latitude),
      longitude: optionalNumber(longitude),
      notes: notes.trim() || null,
      items: items.map((item) => ({
        inventory_id: Number(item.inventory_id),
        quantity: Number(item.quantity),
        notes: item.notes.trim() || null,
      })),
    };

    createOrder.mutate(payload, {
      onSuccess: () => router.push(`/${locale}/orders`),
    });
  }

  return (
    <main className="mx-auto w-full max-w-6xl space-y-6 p-4 sm:p-6 lg:p-8">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold">{t("title")}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {t("description")}
          </p>
        </div>

        {/* Order information */}
        <section className="space-y-5 rounded-xl border bg-card p-5 sm:p-6">
          <h2 className="font-semibold">{t("orderInformation")}</h2>

          <div className="grid gap-5 sm:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="placed-by">{t("placedBy")}</Label>
              <select
                id="placed-by"
                className={selectClass}
                required
                value={placedBy}
                disabled={placedByQuery.isPending}
                onChange={(e) => setPlacedBy(e.target.value)}
              >
                <option value="">{t("selectPlacedBy")}</option>
                {placedByQuery.data?.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.name}
                  </option>
                ))}
              </select>
              {placedByQuery.isError && (
                <p className="text-xs text-destructive">{t("lookupError")}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="seller-type">{t("sellerType")}</Label>
              <select
                id="seller-type"
                className={selectClass}
                value={sellerType}
                onChange={(e) => {
                  setSellerType(e.target.value as SellerType);
                  setSellerId("");
                }}
              >
                <option value="supplier">{t("supplier")}</option>
                <option value="warehouse">{t("warehouse")}</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="seller-id">{t("sellerId")}</Label>
              <select
                id="seller-id"
                className={selectClass}
                required
                value={sellerId}
                disabled={sellersQuery.isPending}
                onChange={(e) => setSellerId(e.target.value)}
              >
                <option value="">{t("selectSeller")}</option>
                {sellersQuery.data?.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.name}
                  </option>
                ))}
              </select>
              {sellersQuery.isError && (
                <p className="text-xs text-destructive">{t("lookupError")}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="order-notes">{t("notes")}</Label>
            <Textarea
              id="order-notes"
              maxLength={1000}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
        </section>

        {/* Delivery */}
        <section className="space-y-5 rounded-xl border bg-card p-5 sm:p-6">
          <h2 className="font-semibold">{t("delivery")}</h2>

          <div className="grid gap-5 sm:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="delivery-country">{t("country")}</Label>
              <Input
                id="delivery-country"
                maxLength={100}
                value={country}
                onChange={(e) => setCountry(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="delivery-latitude">{t("latitude")}</Label>
              <Input
                id="delivery-latitude"
                type="number"
                step="any"
                min={-90}
                max={90}
                value={latitude}
                onChange={(e) => setLatitude(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="delivery-longitude">{t("longitude")}</Label>
              <Input
                id="delivery-longitude"
                type="number"
                step="any"
                min={-180}
                max={180}
                value={longitude}
                onChange={(e) => setLongitude(e.target.value)}
              />
            </div>
          </div>
        </section>

        {/* Items */}
        <section className="space-y-5 rounded-xl border bg-card p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-semibold">{t("items")}</h2>
            <Button
              type="button"
              variant="outline"
              onClick={() => setItems((prev) => [...prev, { ...emptyItem }])}
            >
              <Plus className="me-2 size-4" />
              {t("addItem")}
            </Button>
          </div>

          <p className="text-xs text-muted-foreground">{t("inventoryHint")}</p>

          <div className="space-y-4">
            {items.map((item, index) => (
              <div
                key={index}
                className="grid gap-4 rounded-lg border p-4 sm:grid-cols-[1fr_1fr_2fr_auto] sm:items-end"
              >
                <div className="space-y-2">
                  <Label htmlFor={`item-inventory-${index}`}>
                    {t("inventoryId")}
                  </Label>
                  <Input
                    id={`item-inventory-${index}`}
                    type="number"
                    min={1}
                    required
                    value={item.inventory_id}
                    onChange={(e) =>
                      updateItem(index, { inventory_id: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`item-quantity-${index}`}>
                    {t("quantity")}
                  </Label>
                  <Input
                    id={`item-quantity-${index}`}
                    type="number"
                    min={1}
                    required
                    value={item.quantity}
                    onChange={(e) =>
                      updateItem(index, { quantity: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`item-notes-${index}`}>
                    {t("itemNotes")}
                  </Label>
                  <Input
                    id={`item-notes-${index}`}
                    maxLength={500}
                    value={item.notes}
                    onChange={(e) =>
                      updateItem(index, { notes: e.target.value })
                    }
                  />
                </div>

                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  disabled={items.length === 1}
                  aria-label={t("removeItem")}
                  onClick={() =>
                    setItems((prev) => prev.filter((_, i) => i !== index))
                  }
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </section>

        {createOrder.isError && (
          <p className="text-sm text-destructive">
            {getApiErrorMessage(createOrder.error) ?? t("error")}
          </p>
        )}

        <div className="flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={createOrder.isPending}
            onClick={() => router.back()}
          >
            {t("cancel")}
          </Button>
          <Button type="submit" disabled={createOrder.isPending}>
            {createOrder.isPending ? t("creating") : t("submit")}
          </Button>
        </div>
      </form>
    </main>
  );
}
