
"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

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
import useUpdateManufacturer from "@/features/manufacturer/hook/useUpdateManufacturer";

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

  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [file, setFile] = useState<File | undefined>();

  const {
    mutate: updateManufacturer,
    isPending,
  } = useUpdateManufacturer(manufacturer?.id ?? 0);

  // تعبئة النموذج عند فتح Dialog أو تغيير الشركة المختارة
  useEffect(() => {
    if (open && manufacturer) {
      setName(manufacturer.name);
      setCountry(manufacturer.country);
      setFile(undefined);
    }
  }, [open, manufacturer]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!manufacturer) return;

    updateManufacturer(
      {
        name: name.trim(),
        country: country.trim(),
        path: file,
      },
      {
      onSettled: () => {
          onOpenChange(false);
        },
      }
    );
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (isPending) return;

    onOpenChange(nextOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <form onSubmit={handleSubmit}>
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
              <Label htmlFor="manufacturer-name">
                {t("name")}
              </Label>

              <Input
                id="manufacturer-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder={t("namePlaceholder")}
                disabled={isPending}
                required
              />
            </div>

            {/* Country */}
            <div className="space-y-2">
              <Label htmlFor="manufacturer-country">
                {t("country")}
              </Label>

              <Input
                id="manufacturer-country"
                value={country}
                onChange={(event) => setCountry(event.target.value)}
                placeholder={t("countryPlaceholder")}
                disabled={isPending}
                required
              />
            </div>

            {/* Image */}
            <div className="space-y-2">
              <Label htmlFor="manufacturer-image">
                {t("image")}
              </Label>

              <Input
                id="manufacturer-image"
                type="file"
                accept="image/*"
                disabled={isPending}
                onChange={(event) => {
                  setFile(event.target.files?.[0]);
                }}
              />

              <p className="text-xs text-muted-foreground">
                {t("imageHint")}
              </p>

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

            <Button
              type="submit"
              disabled={
                isPending ||
                !manufacturer ||
                !name.trim() ||
                !country.trim()
              }
            >
              {isPending ? t("saving") : t("save")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
