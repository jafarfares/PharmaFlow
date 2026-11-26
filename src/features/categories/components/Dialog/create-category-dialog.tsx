"use client";

import { useTranslations } from "next-intl";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import axios from "axios";

import useCreateCategories from "@/features/categories/hook/useCreateCategories";

interface CreateCategoryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CreateCategoryDialog({
  open,
  onOpenChange,
}: CreateCategoryDialogProps) {
  const t = useTranslations("CategoryDialogs");
  const [name, setName] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const { mutate, isPending } = useCreateCategories();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!file || !name.trim()) return;

    onOpenChange(false);

    mutate(
      { name: name.trim(), path: file },
      {
        onSuccess: () => {
          toast.add({
            type: "success",
            description: t("categoryCreatedSuccessfully"),
            priority: "high",
          });
          onOpenChange(false);
          setName("");
          setFile(null);
        },
        onError: (error: unknown) => {
          const responseData = axios.isAxiosError(error)
            ? error.response?.data
            : undefined;
          const serverMessage =
            responseData && typeof responseData === "object" && "message" in responseData
              ? responseData.message
              : undefined;
          const validationErrors =
            responseData && typeof responseData === "object" && "errors" in responseData
              ? responseData.errors
              : undefined;
          const firstValidationError =
            validationErrors && typeof validationErrors === "object"
              ? Object.values(validationErrors).flat()[0]
              : undefined;
          const description =
            (typeof firstValidationError === "string" && firstValidationError) ||
            (typeof serverMessage === "string" && serverMessage) ||
            (error instanceof Error && error.message) ||
            t("failedToCreateCategoryPleaseTry");

          toast.add({
            type: "error",
            description,
            priority: "high",
          });
        },
      }
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("createCategory")}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="category-name">{t("categoryName")}</label>
            <Input
              id="category-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="category-image">{t("categoryImage")}</label>
            <Input
              id="category-image"
              type="file"
              accept="image/*"
              onChange={(e) =>
                setFile(e.target.files?.[0] ?? null)
              }
              required
            />
          </div>

          <Button type="submit" disabled={isPending || !name.trim() || !file}>
            {isPending ? t("creating") : t("create")}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}