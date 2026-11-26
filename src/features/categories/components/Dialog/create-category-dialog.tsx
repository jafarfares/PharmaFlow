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

import useCreateCategories from "@/features/categories/hooks/useCreateCategories";

interface CreateCategoryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CreateCategoryDialog({
  open,
  onOpenChange,
}: CreateCategoryDialogProps) {
  const t = useTranslations("CategoryDialogs");
  const tv = useTranslations("Validation");

  const schema = useMemo(
    () =>
      z.object({
        name: z.string().trim().min(1, tv("required")),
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
    defaultValues: { name: "" },
  });

  const { mutate, isPending } = useCreateCategories();

  const handleOpenChange = (nextOpen: boolean) => {
    if (isPending) return;
    if (!nextOpen) reset();
    onOpenChange(nextOpen);
  };

  // The dialog closes and resets only after the server accepts the request,
  // so a failed request keeps the user's input on screen.
  const onSubmit = handleSubmit((values) => {
    mutate(
      { name: values.name, path: values.image },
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
          <DialogTitle>{t("createCategory")}</DialogTitle>
        </DialogHeader>

        <form onSubmit={onSubmit} className="space-y-4" noValidate>
          <div className="space-y-2">
            <label htmlFor="category-name">{t("categoryName")}</label>
            <Input
              id="category-name"
              aria-invalid={!!errors.name}
              {...register("name")}
            />
            {errors.name && (
              <p className="text-sm text-destructive">{errors.name.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="category-image">{t("categoryImage")}</label>
            <Input
              id="category-image"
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
            {isPending ? t("creating") : t("create")}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
