"use client";

import MediaImage from "@/components/shared/media-image";

import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  GalleryHorizontal,
  Image as ImageIcon,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import useShowSlider from "@/features/slider/hooks/useShowSlider";
import {
  resolveMediaCandidates,
  resolveMediaUrl,
} from "@/features/slider/utils/resolve-media-url";
import {
  SLIDER_MEDIA_TYPES,
  SLIDER_STATUSES,
  SLIDER_VIDEO_TYPE,
} from "@/features/slider/utils/slider-options";

interface SliderDetailsProps {
  id: number;
}

export default function SliderDetails({ id }: SliderDetailsProps) {
  const { data: slider, isLoading, isError } = useShowSlider(id);

  const t = useTranslations("Slider.details");
  const tOptions = useTranslations("Slider.options");
  const locale = useLocale();
  const router = useRouter();

  const isArabic = locale === "ar";

  const formatDate = (date: string | null) => {
    if (!date) return "-";

    const value = new Date(date);

    return Number.isNaN(value.getTime())
      ? "-"
      : new Intl.DateTimeFormat(isArabic ? "ar-IQ" : "en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }).format(value);
  };

  if (isLoading) {
    return (
      <div className="space-y-4 p-4">
        <div className="h-8 w-48 animate-pulse rounded-md bg-muted" />
        <div className="h-64 animate-pulse rounded-xl bg-muted" />
        <div className="h-40 animate-pulse rounded-xl bg-muted" />
      </div>
    );
  }

  if (isError || !slider) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center gap-3 p-4 text-center">
        <GalleryHorizontal className="h-10 w-10 text-muted-foreground" />
        <h2 className="text-lg font-semibold">{t("error")}</h2>
        <Button variant="outline" onClick={() => router.back()}>
          {t("back")}
        </Button>
      </div>
    );
  }

  const mediaType = SLIDER_MEDIA_TYPES.find(
    (item) => item.value === slider.media_type
  );
  const statusKey =
    SLIDER_STATUSES[slider.status as keyof typeof SLIDER_STATUSES];

  return (
    <div className="space-y-6 p-4 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">{t("title")}</h1>
          <p className="text-sm text-muted-foreground">{t("description")}</p>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
          className="w-fit gap-2"
        >
          {isArabic ? (
            <ArrowRight className="h-4 w-4" />
          ) : (
            <ArrowLeft className="h-4 w-4" />
          )}
          {t("back")}
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <section className="rounded-xl border bg-card p-5 shadow-sm sm:p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <GalleryHorizontal className="h-5 w-5" />
            </div>

            <div>
              <h2 className="font-semibold">{t("information")}</h2>
              <p className="text-sm text-muted-foreground">
                {t("informationDescription")}
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">{t("sliderTitle")}</p>
              <p className="break-words font-semibold">{slider.title || "-"}</p>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">{t("requestedBy")}</p>
              <p className="break-words font-semibold">{slider.requested_by}</p>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">{t("mediaType")}</p>
              <p className="font-semibold">
                {mediaType
                  ? tOptions(`mediaType.${mediaType.key}`)
                  : slider.media_type}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                {t("targetAudience")}
              </p>
              <p className="font-semibold">
                {slider.target_audience
                  ? tOptions(`audience.${slider.target_audience}`)
                  : "-"}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">{t("status")}</p>
              <Badge
                variant={
                  statusKey === "approved"
                    ? "default"
                    : statusKey === "rejected"
                      ? "destructive"
                      : "secondary"
                }
              >
                {statusKey ? tOptions(`status.${statusKey}`) : slider.status}
              </Badge>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">{t("active")}</p>
              {slider.is_active ? (
                <Badge>{t("activeYes")}</Badge>
              ) : (
                <Badge variant="secondary">{t("activeNo")}</Badge>
              )}
            </div>

            {slider.reject_reason && (
              <div className="space-y-2 sm:col-span-2">
                <p className="text-sm text-muted-foreground">
                  {t("rejectReason")}
                </p>
                <p className="break-words font-medium">{slider.reject_reason}</p>
              </div>
            )}
          </div>
        </section>

        <section className="overflow-hidden rounded-xl border bg-card shadow-sm">
          <div className="border-b p-4">
            <h2 className="font-semibold">{t("media")}</h2>
          </div>

          <div className="p-4">
            {slider.media_url && slider.media_type === SLIDER_VIDEO_TYPE ? (
              <video
                src={resolveMediaUrl(slider.media_url)}
                controls
                preload="metadata"
                className="aspect-video w-full rounded-xl bg-black"
              />
            ) : (
              <MediaImage
                src={resolveMediaCandidates(slider.media_url)[0]}
                fallbackSrcs={resolveMediaCandidates(slider.media_url).slice(1)}
                alt={slider.title ?? ""}
                aspect="aspect-video"
                priority
                fallback={
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <ImageIcon className="h-10 w-10" />
                    <span className="text-sm">{t("noMedia")}</span>
                  </div>
                }
              />
            )}
          </div>
        </section>
      </div>

      <section className="rounded-xl border bg-card p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <CalendarDays className="h-5 w-5 text-primary" />
          <h2 className="font-semibold">{t("dates")}</h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">{t("startDate")}</p>
            <p className="font-medium">{formatDate(slider.start_date)}</p>
          </div>

          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">{t("endDate")}</p>
            <p className="font-medium">{formatDate(slider.end_date)}</p>
          </div>

          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">{t("createdAt")}</p>
            <p className="font-medium">{formatDate(slider.created_at)}</p>
          </div>

          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">{t("updatedAt")}</p>
            <p className="font-medium">{formatDate(slider.updated_at)}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
