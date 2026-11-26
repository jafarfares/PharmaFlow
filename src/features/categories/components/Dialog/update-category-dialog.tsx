"use client";

import { useTranslations } from "next-intl";

import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import useUpdateCategories from "@/features/categories/hook/useUpdateCategories";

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
  const [name, setName] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const { mutate, isPending } = useUpdateCategories();

  const closeAndReset = () => {
    onOpenChange(false);
    setName("");
    setFile(null);
  };

  // Populate form when category changes
  useEffect(() => {
    if (open && category) {
      setName(category.name);
      setFile(null);
    }
  }, [open, category]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!category || !name.trim()) return;

    mutate(
      {
        id: category.id,
        data: {
          name: name.trim(),
          ...(file ? { path: file } : {}),
        },
      },
      {
        onSuccess: () => {
          closeAndReset();
        },
        onError: () => closeAndReset(),
      }
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("updateCategory")}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="update-category-name">
              {t("categoryName")}
            </label>

            <Input
              id="update-category-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="update-category-image">
              {t("categoryImage")}
            </label>

            <Input
              id="update-category-image"
              type="file"
              accept="image/*"
              onChange={(e) =>
                setFile(e.target.files?.[0] ?? null)
              }
            />

            <p className="text-sm text-muted-foreground">
              {t("leaveEmptyToKeepTheExisting")}
            </p>
          </div>

          <Button
            type="submit"
            disabled={isPending || !name.trim() || !category}
          >
            {isPending ? t("updating") : t("update")}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
