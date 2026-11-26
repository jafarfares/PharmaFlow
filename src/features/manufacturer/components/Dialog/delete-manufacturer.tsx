
"use client";

import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import type { Manufacturer } from "@/features/manufacturer/types/get-all-manufacturer";
import useDeleteManufacturer from "@/features/manufacturer/hooks/useDeleteManufacturer";

interface DeleteManufacturerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  manufacturer: Manufacturer | null;
}

export default function DeleteManufacturerDialog({
  open,
  onOpenChange,
  manufacturer,
}: DeleteManufacturerDialogProps) {
  const t = useTranslations("Manufacturer.deleteDialog");

  const {
    mutate: deleteManufacturer,
    isPending: isDeleting,
  } = useDeleteManufacturer();

  const handleDelete = () => {
    if (!manufacturer) return;

    deleteManufacturer(manufacturer.id, {
      onSuccess: () => {
        onOpenChange(false);
      },
    });
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!isDeleting) {
          onOpenChange(nextOpen);
        }
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {t("title")}
          </DialogTitle>

          <DialogDescription>
            {t("description", {
              name: manufacturer?.name ?? "",
            })}
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            disabled={isDeleting}
            onClick={() => onOpenChange(false)}
          >
            {t("cancel")}
          </Button>

          <Button
            type="button"
            variant="destructive"
            disabled={isDeleting || !manufacturer}
            onClick={handleDelete}
          >
            {isDeleting ? t("deleting") : t("confirm")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
