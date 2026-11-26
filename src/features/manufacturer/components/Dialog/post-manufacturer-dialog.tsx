"use client";

import { useMemo } from "react";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import usePostManufacturer from "@/features/manufacturer/hooks/usePostManufacturer";

interface CreateManufacturerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CreateManufacturerDialog({
  open,
  onOpenChange,
}: CreateManufacturerDialogProps) {
  const t = useTranslations("ManufacturerDialog");
  const tv = useTranslations("Validation");

  const schema = useMemo(
    () =>
      z.object({
        name: z.string().trim().min(1, tv("required")),
        country: z.string().trim().min(1, tv("required")),
        image: z.custom<File>((value) => value instanceof File, tv("imageRequired")),
      }),
    [tv],
  );
  type FormValues = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", country: "" },
  });

  const { mutate, isPending } = usePostManufacturer();

  const handleOpenChange = (nextOpen: boolean) => {
    if (isPending) return;
    if (!nextOpen) reset();
    onOpenChange(nextOpen);
  };

  const onSubmit = handleSubmit((values) => {
    mutate(
      { name: values.name, country: values.country, path: values.image },
      {
        onSuccess: () => {
          reset();
          onOpenChange(false);
        },
      },
    );
  });

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("addManufacturer")}</DialogTitle>
        </DialogHeader>

        <form onSubmit={onSubmit} className="space-y-4" noValidate>
          <div className="space-y-2">
            <label htmlFor="manufacturer-name">{t("manufacturerName")}</label>
            <Input
              id="manufacturer-name"
              placeholder={t("enterManufacturerName")}
              aria-invalid={!!errors.name}
              {...register("name")}
            />
            {errors.name && (
              <p className="text-sm text-destructive">{errors.name.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="manufacturer-country">{t("country")}</label>
            <Input
              id="manufacturer-country"
              placeholder={t("enterCountry")}
              aria-invalid={!!errors.country}
              {...register("country")}
            />
            {errors.country && (
              <p className="text-sm text-destructive">
                {errors.country.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="manufacturer-image">{t("manufacturerImage")}</label>
            <Input
              id="manufacturer-image"
              type="file"
              accept="image/*"
              aria-invalid={!!errors.image}
              onChange={(e) =>
                setValue("image", e.target.files?.[0] as File, {
                  shouldValidate: true,
                })
              }
            />
            {errors.image && (
              <p className="text-sm text-destructive">{errors.image.message}</p>
            )}
          </div>

          <Button type="submit" disabled={isPending}>
            {isPending ? t("creating") : t("createManufacturer")}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
