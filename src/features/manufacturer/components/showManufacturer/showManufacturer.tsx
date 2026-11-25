"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CalendarDays,
  Globe,
  Image as ImageIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import useShowManufacturer from "@/features/manufacturer/hook/useShowManufacturer";

interface ManufacturerDetailsProps {
  id: number;
}

export default function ManufacturerDetails({
  id,
}: ManufacturerDetailsProps) {
  const { data: manufacturer, isLoading, isError } =
    useShowManufacturer(id);

  const t = useTranslations("Manufacturer.details");
  const locale = useLocale();
  const router = useRouter();

  const isArabic = locale === "ar";

  const formatDate = (date: string) => {
    return new Intl.DateTimeFormat(
      isArabic ? "ar-IQ" : "en-US",
      {
        year: "numeric",
        month: "long",
        day: "numeric",
      }
    ).format(new Date(date));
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

  if (isError || !manufacturer) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center gap-3 p-4 text-center">
        <Building2 className="h-10 w-10 text-muted-foreground" />

        <h2 className="text-lg font-semibold">
          {t("error")}
        </h2>

        <Button variant="outline" onClick={() => router.back()}>
          {t("back")}
        </Button>
      </div>
    );
  }

  const primaryImage =
    manufacturer.media.find((item) => item.is_primary) ??
    manufacturer.media[0];

  const otherImages = manufacturer.media.filter(
    (item) => item.id !== primaryImage?.id
  );

  return (
    <div className="space-y-6 p-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">
            {t("title")}
          </h1>

          <p className="text-sm text-muted-foreground">
            {t("description")}
          </p>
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

      {/* Main information */}
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        {/* Manufacturer information */}
        <section className="rounded-xl border bg-card p-5 shadow-sm sm:p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Building2 className="h-5 w-5" />
            </div>

            <div>
              <h2 className="font-semibold">
                {t("information")}
              </h2>
              <p className="text-sm text-muted-foreground">
                {t("informationDescription")}
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                {t("name")}
              </p>

              <p className="break-words font-semibold">
                {manufacturer.name}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                {t("country")}
              </p>

              <div className="flex items-center gap-2 font-semibold">
                <Globe className="h-4 w-4 text-muted-foreground" />
                {manufacturer.country}
              </div>
            </div>
          </div>
        </section>

        {/* Primary image */}
        <section className="overflow-hidden rounded-xl border bg-card shadow-sm">
          <div className="border-b p-4">
            <h2 className="font-semibold">{t("mainImage")}</h2>
          </div>

          <div className="flex min-h-48 items-center justify-center bg-muted/40 p-4">
            {primaryImage ? (
              <img
                src={primaryImage.url}
                alt={manufacturer.name}
                className="max-h-56 w-full rounded-lg object-contain"
              />
            ) : (
              <div className="flex flex-col items-center gap-2 text-muted-foreground">
                <ImageIcon className="h-10 w-10" />
                <span className="text-sm">{t("noImages")}</span>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Dates */}
      <section className="rounded-xl border bg-card p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <CalendarDays className="h-5 w-5 text-primary" />
          <h2 className="font-semibold">{t("dates")}</h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">
              {t("createdAt")}
            </p>
            <p className="font-medium">
              {formatDate(manufacturer.created_at)}
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">
              {t("updatedAt")}
            </p>
            <p className="font-medium">
              {formatDate(manufacturer.updated_at)}
            </p>
          </div>
        </div>
      </section>

      {/* Other images */}
      <section className="rounded-xl border bg-card p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h2 className="font-semibold">{t("gallery")}</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {t("galleryDescription")}
            </p>
          </div>

          <span className="rounded-full bg-muted px-3 py-1 text-sm font-medium">
            {manufacturer.media.length}
          </span>
        </div>

        {otherImages.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {otherImages.map((media) => (
              <div
                key={media.id}
                className="overflow-hidden rounded-lg border bg-muted/30 p-2"
              >
                <img
                  src={media.url}
                  alt={manufacturer.name}
                  className="h-36 w-full rounded-md object-contain sm:h-44"
                />
              </div>
            ))}
          </div>
        ) : (
          <p className="py-8 text-center text-sm text-muted-foreground">
            {t("noAdditionalImages")}
          </p>
        )}
      </section>
    </div>
  );
}