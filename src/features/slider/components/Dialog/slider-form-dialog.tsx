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

import type { Slider } from "@/features/slider/types/get-all-sliders";
import usePostSlider from "@/features/slider/hooks/usePostSlider";
import useUpdateSlider from "@/features/slider/hooks/useUpdateSlider";
import {
  SLIDER_AUDIENCES,
  SLIDER_MEDIA_TYPES,
  toDateTimeLocal,
} from "@/features/slider/utils/slider-options";

interface SliderFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** When provided the dialog edits this slider, otherwise it creates a new one. */
  slider: Slider | null;
}

const selectClassName =
  "h-8 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-50";

export default function SliderFormDialog({
  open,
  onOpenChange,
  slider,
}: SliderFormDialogProps) {
  const isEdit = slider !== null;

  const t = useTranslations("Slider.form");
  const tOptions = useTranslations("Slider.options");

  const [title, setTitle] = useState("");
  const [mediaType, setMediaType] = useState("0");
  const [audience, setAudience] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [file, setFile] = useState<File | undefined>();

  const { mutate: createSlider, isPending: isCreating } = usePostSlider();
  const { mutate: updateSlider, isPending: isUpdating } = useUpdateSlider(
    slider?.id ?? 0
  );

  const isPending = isCreating || isUpdating;

  // Fill (or reset) the form every time the dialog is opened.
  useEffect(() => {
    if (!open) return;

    setTitle(slider?.title ?? "");
    setMediaType(String(slider?.media_type ?? 0));
    setAudience(slider?.target_audience ?? "");
    setStartDate(toDateTimeLocal(slider?.start_date));
    setEndDate(toDateTimeLocal(slider?.end_date));
    setFile(undefined);
  }, [open, slider]);

  const handleOpenChange = (nextOpen: boolean) => {
    if (isPending) return;

    onOpenChange(nextOpen);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const common = {
      title: title.trim(),
      media_type: Number(mediaType),
      target_audience: audience || undefined,
      start_date: startDate,
      end_date: endDate,
    };

    if (isEdit) {
      updateSlider(
        { ...common, media: file },
        { onSuccess: () => onOpenChange(false) }
      );
      return;
    }

    if (!file) return;

    createSlider(
      { ...common, media: file },
      { onSuccess: () => onOpenChange(false) }
    );
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{isEdit ? t("editTitle") : t("createTitle")}</DialogTitle>
            <DialogDescription>
              {isEdit ? t("editDescription") : t("createDescription")}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-5 py-6">
            <div className="space-y-2">
              <Label htmlFor="slider-title">{t("title")}</Label>

              <Input
                id="slider-title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder={t("titlePlaceholder")}
                maxLength={255}
                disabled={isPending}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="slider-media-type">{t("mediaType")}</Label>

                <select
                  id="slider-media-type"
                  value={mediaType}
                  onChange={(event) => setMediaType(event.target.value)}
                  disabled={isPending}
                  className={selectClassName}
                >
                  {SLIDER_MEDIA_TYPES.map((type) => (
                    <option key={type.value} value={type.value}>
                      {tOptions(`mediaType.${type.key}`)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="slider-audience">{t("targetAudience")}</Label>

                <select
                  id="slider-audience"
                  value={audience}
                  onChange={(event) => setAudience(event.target.value)}
                  disabled={isPending}
                  className={selectClassName}
                >
                  <option value="">{t("allAudiences")}</option>
                  {SLIDER_AUDIENCES.map((item) => (
                    <option key={item} value={item}>
                      {tOptions(`audience.${item}`)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="slider-start">{t("startDate")}</Label>

                <Input
                  id="slider-start"
                  type="datetime-local"
                  value={startDate}
                  onChange={(event) => setStartDate(event.target.value)}
                  disabled={isPending}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="slider-end">{t("endDate")}</Label>

                <Input
                  id="slider-end"
                  type="datetime-local"
                  value={endDate}
                  onChange={(event) => setEndDate(event.target.value)}
                  disabled={isPending}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="slider-media">{t("media")}</Label>

              <Input
                id="slider-media"
                type="file"
                accept="image/*,video/*"
                disabled={isPending}
                onChange={(event) => setFile(event.target.files?.[0])}
                required={!isEdit}
              />

              {isEdit && (
                <p className="text-xs text-muted-foreground">
                  {t("mediaHint")}
                </p>
              )}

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
                !startDate ||
                !endDate ||
                (!isEdit && !file)
              }
            >
              {isPending ? t("saving") : isEdit ? t("save") : t("create")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
