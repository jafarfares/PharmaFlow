"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import type { Order } from "@/features/order/types/order";
import type { UpdateOrderPayload } from "@/features/order/types/update-order";
import useUpdateOrder from "@/features/order/hooks/useUpdateOrder";
import { ORDER_STATUS_VALUES } from "@/features/order/utils/order-utils";

interface UpdateOrderDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order: Order;
}

const selectClass =
  "h-8 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30";

export default function UpdateOrderDialog({
  open,
  onOpenChange,
  order,
}: UpdateOrderDialogProps) {
  const t = useTranslations("Orders");

  // The response status string cannot be mapped to the 1..7 enum (the mapping
  // is undocumented), so nothing is preselected; only changed fields are sent.
  // State initialises from props: the parent mounts this dialog only while open.
  const [status, setStatus] = useState("");
  const [notes, setNotes] = useState(order.notes ?? "");

  const { mutate: updateOrder, isPending } = useUpdateOrder(order.id);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const payload: UpdateOrderPayload = {};
    if (status !== "") payload.status = Number(status);
    if (notes !== (order.notes ?? "")) {
      payload.notes = notes.trim() === "" ? null : notes;
    }

    if (Object.keys(payload).length === 0) {
      onOpenChange(false);
      return;
    }

    updateOrder(payload, { onSuccess: () => onOpenChange(false) });
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!isPending) onOpenChange(next);
      }}
    >
      <DialogContent className="sm:max-w-[500px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{t("updateDialog.title")}</DialogTitle>
            <DialogDescription>
              {t("updateDialog.description", {
                name: order.code ?? `#${order.id}`,
              })}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-5 py-6">
            <div className="space-y-2">
              <Label htmlFor="order-new-status">
                {t("updateDialog.status")}
              </Label>
              <select
                id="order-new-status"
                className={selectClass}
                value={status}
                disabled={isPending}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="">{t("updateDialog.keepStatus")}</option>
                {ORDER_STATUS_VALUES.map((value) => (
                  <option key={value} value={value}>
                    {t("statusValue", { value })}
                  </option>
                ))}
              </select>
              <p className="text-xs text-muted-foreground">
                {t("updateDialog.statusHint")}
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="order-notes">{t("updateDialog.notes")}</Label>
              <Textarea
                id="order-notes"
                value={notes}
                disabled={isPending}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={isPending}
              onClick={() => onOpenChange(false)}
            >
              {t("updateDialog.cancel")}
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? t("updateDialog.saving") : t("updateDialog.save")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
