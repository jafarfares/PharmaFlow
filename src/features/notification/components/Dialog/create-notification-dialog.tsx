"use client";

import { useMemo } from "react";
import { useTranslations } from "next-intl";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import useCreateNotification from "@/features/notification/hooks/useCreateNotification";
import type {
  CreateNotificationPayload,
  NotificationBroadcastTo,
} from "@/features/notification/types/notification";

interface CreateNotificationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const BROADCAST_TARGETS = [
  "suppliers",
  "warehouses",
  "pharmacies",
  "staff",
  "all",
] as const satisfies readonly NotificationBroadcastTo[];

export default function CreateNotificationDialog({
  open,
  onOpenChange,
}: CreateNotificationDialogProps) {
  const t = useTranslations("Notifications.createDialog");
  const tTarget = useTranslations("Notifications.options.broadcastTo");

  const schema = useMemo(
    () =>
      z.object({
        title: z.string().trim().min(1, t("errors.title")),
        body: z.string().trim().min(1, t("errors.body")),
        type: z.string().trim().min(1, t("errors.type")),
        data: z.string(),
        isBroadcast: z.boolean(),
        broadcastTo: z.enum(BROADCAST_TARGETS, {
          message: t("errors.broadcastTo"),
        }),
      }),
    [t],
  );
  type FormValues = z.infer<typeof schema>;

  const {
    register,
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: "",
      body: "",
      type: "announcement",
      data: "",
      isBroadcast: true,
    },
  });

  const isBroadcast = watch("isBroadcast");
  const { mutate, isPending } = useCreateNotification();

  const handleOpenChange = (nextOpen: boolean) => {
    if (isPending) return;
    if (!nextOpen) reset();
    onOpenChange(nextOpen);
  };

  const onSubmit = handleSubmit((values) => {
    // Specific-users mode is blocked until a users API exists (see notice below).
    if (!values.isBroadcast) return;

    const dataItems = values.data
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean);

    // user_ids must NOT be sent when is_broadcast is true.
    const payload: CreateNotificationPayload = {
      title: values.title,
      body: values.body,
      type: values.type,
      ...(dataItems.length > 0 ? { data: dataItems } : {}),
      is_broadcast: true,
      broadcast_to: values.broadcastTo,
    };

    mutate(payload, {
      onSuccess: () => {
        reset();
        onOpenChange(false);
      },
    });
  });

  const targetItems = BROADCAST_TARGETS.map((value) => ({
    value,
    label: tTarget(value),
  }));

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("title")}</DialogTitle>
          <DialogDescription>{t("description")}</DialogDescription>
        </DialogHeader>

        <form onSubmit={onSubmit} className="space-y-4" noValidate>
          <div className="space-y-2">
            <label htmlFor="notification-title">{t("fields.title")}</label>
            <Input
              id="notification-title"
              aria-invalid={!!errors.title}
              {...register("title")}
            />
            {errors.title && (
              <p className="text-sm text-destructive">{errors.title.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="notification-body">{t("fields.body")}</label>
            <Textarea
              id="notification-body"
              aria-invalid={!!errors.body}
              {...register("body")}
            />
            {errors.body && (
              <p className="text-sm text-destructive">{errors.body.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="notification-type">{t("fields.type")}</label>
            <Input
              id="notification-type"
              aria-invalid={!!errors.type}
              {...register("type")}
            />
            {errors.type && (
              <p className="text-sm text-destructive">{errors.type.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="notification-data">{t("fields.data")}</label>
            <Textarea
              id="notification-data"
              placeholder={t("fields.dataHint")}
              {...register("data")}
            />
          </div>

          <div className="flex items-center justify-between gap-3">
            <label htmlFor="notification-broadcast">
              {t("fields.isBroadcast")}
            </label>
            <Controller
              control={control}
              name="isBroadcast"
              render={({ field }) => (
                <Switch
                  id="notification-broadcast"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              )}
            />
          </div>

          {isBroadcast ? (
            <div className="space-y-2">
              <label>{t("fields.broadcastTo")}</label>
              <Controller
                control={control}
                name="broadcastTo"
                render={({ field }) => (
                  <Select
                    items={targetItems}
                    value={field.value ?? null}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger
                      className="w-full"
                      aria-invalid={!!errors.broadcastTo}
                    >
                      <SelectValue
                        placeholder={t("fields.broadcastToPlaceholder")}
                      />
                    </SelectTrigger>
                    <SelectContent>
                      {targetItems.map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                          {item.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.broadcastTo && (
                <p className="text-sm text-destructive">
                  {errors.broadcastTo.message}
                </p>
              )}
            </div>
          ) : (
            <p className="rounded-lg border border-dashed p-3 text-sm text-muted-foreground">
              {t("usersUnavailable")}
            </p>
          )}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={isPending}
              onClick={() => handleOpenChange(false)}
            >
              {t("cancel")}
            </Button>
            <Button type="submit" disabled={isPending || !isBroadcast}>
              {isPending ? t("sending") : t("send")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
