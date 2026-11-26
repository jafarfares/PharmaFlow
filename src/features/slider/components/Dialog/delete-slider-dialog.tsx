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

import type { Slider } from "@/features/slider/types/get-all-sliders";
import useDeleteSlider from "@/features/slider/hooks/useDeleteSlider";

interface DeleteSliderDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  slider: Slider | null;
}

export default function DeleteSliderDialog({
  open,
  onOpenChange,
  slider,
}: DeleteSliderDialogProps) {
  const t = useTranslations("Slider.deleteDialog");

  const { mutate: deleteSlider, isPending: isDeleting } = useDeleteSlider();

  const handleDelete = () => {
    if (!slider) return;

    deleteSlider(slider.id, {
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
          <DialogTitle>{t("title")}</DialogTitle>

          <DialogDescription>
            {t("description", {
              name: slider?.title || `#${slider?.id ?? ""}`,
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
            disabled={isDeleting || !slider}
            onClick={handleDelete}
          >
            {isDeleting ? t("deleting") : t("confirm")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
