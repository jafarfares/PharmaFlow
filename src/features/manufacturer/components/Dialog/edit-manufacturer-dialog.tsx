"use client";

import { useEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import type { Manufacturer } from "@/features/manufacturer/types/get-all-manufacturer";
import useUpdateManufacturer from "@/features/manufacturer/hooks/useUpdateManufacturer";

interface EditManufacturerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  manufacturer: Manufacturer | null;
}

export default function EditManufacturerDialog({
  open,
  onOpenChange,
  manufacturer,
}: EditManufacturerDialogProps) {
  const t = useTranslations("Manufacturer.editDialog");
  const tv = useTranslations("Validation");

  const [file, setFile] = useState<File | undefined>();

  const schema = useMemo(
    () =>
      z.object({
        name: z.string().trim().min(1, tv("required")),
        country: z.string().trim().min(1, tv("required")),
      }),
    [tv],
  );
  type FormValues = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", country: "" },
  });

  const { mutate: updateManufacturer, isPending } = useUpdateManufacturer(
    manufacturer?.id ?? 0,
  );

  // Populate the form when the dialog opens or the selected manufacturer changes.
  useEffect(() => {
    if (open && manufacturer) {
      reset({ name: manufacturer.name, country: manufacturer.country });
    }
  }, [open, manufacturer, reset]);

  const onSubmit = handleSubmit((values) => {
    if (!manufacturer) return;

    updateManufacturer(
      { name: values.name, country: values.country, path: file },
      {
        onSuccess: () => {
          setFile(undefined);
          onOpenChange(false);
        },
      },
    );
  });

  const handleOpenChange = (nextOpen: boolean) => {
    if (isPending) return;

    if (!nextOpen) setFile(undefined);
    onOpenChange(nextOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <form onSubmit={onSubmit} noValidate>
          <DialogHeader>
            <DialogTitle>{t("title")}</DialogTitle>
            <DialogDescription>
              {t("description", {
                name: manufacturer?.name ?? "",
              })}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-5 py-6">
            {/* Manufacturer name */}
            <div className="space-y-2">
              <Label htmlFor="manufacturer-name">{t("name")}</Label>

              <Input
                id="manufacturer-name"
                placeholder={t("namePlaceholder")}
                disabled={isPending}
                aria-invalid={!!errors.name}
                {...register("name")}
              />
              {errors.name && (
                <p className="text-sm text-destructive">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Country */}
            <div className="space-y-2">
              <Label htmlFor="manufacturer-country">{t("country")}</Label>

              <Input
                id="manufacturer-country"
                placeholder={t("countryPlaceholder")}
                disabled={isPending}
                aria-invalid={!!errors.country}
                {...register("country")}
              />
              {errors.country && (
                <p className="text-sm text-destructive">
                  {errors.country.message}
                </p>
              )}
            </div>

            {/* Image */}
            <div className="space-y-2">
              <Label htmlFor="manufacturer-image">{t("image")}</Label>

              <Input
                id="manufacturer-image"
                type="file"
                accept="image/*"
                disabled={isPending}
                onChange={(event) => {
                  setFile(event.target.files?.[0]);
                }}
              />

              <p className="text-xs text-muted-foreground">{t("imageHint")}</p>

              {file && (
                <p className="text-sm text-muted-foreground">
                  {t("selectedFile", { name: file.name })}
                </p>
              )}
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              disabled={isPending}
              onClick={() => handleOpenChange(false)}
            >
              {t("cancel")}
            </Button>

            <Button type="submit" disabled={isPending || !manufacturer}>
              {isPending ? t("saving") : t("save")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
