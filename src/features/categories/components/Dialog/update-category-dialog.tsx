"use client";

import { useEffect, useMemo } from "react";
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

import useUpdateCategories from "@/features/categories/hooks/useUpdateCategories";

interface Category {
  id: number;
  name: string;
}

interface UpdateCategoryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  category: Category | null;
}

export default function UpdateCategoryDialog({
  open,
  onOpenChange,
  category,
}: UpdateCategoryDialogProps) {
  const t = useTranslations("CategoryDialogs");
  const tv = useTranslations("Validation");

  const schema = useMemo(
    () =>
      z.object({
        name: z.string().trim().min(1, tv("required")),
        image: z.custom<File | undefined>().optional(),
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

  const { mutate, isPending } = useUpdateCategories();

  // Populate the form whenever the dialog opens for a category.
  useEffect(() => {
    if (open && category) reset({ name: category.name, image: undefined });
  }, [open, category, reset]);

  const handleOpenChange = (nextOpen: boolean) => {
    if (isPending) return;
    onOpenChange(nextOpen);
  };

  const onSubmit = handleSubmit((values) => {
    if (!category) return;

    mutate(
      {
        id: category.id,
        data: {
          name: values.name,
          ...(values.image ? { path: values.image } : {}),
        },
      },
      { onSuccess: () => onOpenChange(false) },
    );
  });

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("updateCategory")}</DialogTitle>
        </DialogHeader>

        <form onSubmit={onSubmit} className="space-y-4" noValidate>
          <div className="space-y-2">
            <label htmlFor="update-category-name">{t("categoryName")}</label>
            <Input
              id="update-category-name"
              aria-invalid={!!errors.name}
              {...register("name")}
            />
            {errors.name && (
              <p className="text-sm text-destructive">{errors.name.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="update-category-image">{t("categoryImage")}</label>
            <Input
              id="update-category-image"
              type="file"
              accept="image/*"
              onChange={(e) => setValue("image", e.target.files?.[0])}
            />
            <p className="text-sm text-muted-foreground">
              {t("leaveEmptyToKeepTheExisting")}
            </p>
          </div>

          <Button type="submit" disabled={isPending || !category}>
            {isPending ? t("updating") : t("update")}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
