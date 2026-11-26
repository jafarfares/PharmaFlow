"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, MapPin } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import useShowGovernorate from "@/features/governorate/hooks/useShowGovernorate";
import { isGovernorateVisible } from "@/features/governorate/utils/is-visible";

interface GovernorateDetailsProps {
  id: number;
}

export default function GovernorateDetails({ id }: GovernorateDetailsProps) {
  const { data: governorate, isLoading, isError } = useShowGovernorate(id);

  const t = useTranslations("Governorates.details");
  const locale = useLocale();
  const router = useRouter();

  const isArabic = locale === "ar";

  const formatDate = (date: string | null) =>
    date
      ? new Intl.DateTimeFormat(isArabic ? "ar-IQ" : "en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        }).format(new Date(date))
      : "-";

  if (isLoading) {
    return (
      <div className="space-y-4 p-4">
        <div className="h-8 w-48 animate-pulse rounded-md bg-muted" />
        <div className="h-40 animate-pulse rounded-xl bg-muted" />
        <div className="h-32 animate-pulse rounded-xl bg-muted" />
      </div>
    );
  }

  if (isError || !governorate) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center gap-3 p-4 text-center">
        <MapPin className="h-10 w-10 text-muted-foreground" />
        <h2 className="text-lg font-semibold">{t("error")}</h2>
        <Button variant="outline" onClick={() => router.back()}>
          {t("back")}
        </Button>
      </div>
    );
  }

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

      <section className="rounded-xl border bg-card p-5 shadow-sm sm:p-6">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <MapPin className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-semibold">{t("information")}</h2>
            <p className="text-sm text-muted-foreground">
              {t("informationDescription")}
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">{t("id")}</p>
            <p className="font-semibold">{governorate.id}</p>
          </div>

          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">{t("name")}</p>
            <p className="break-words font-semibold">{governorate.name}</p>
          </div>

          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">{t("visible")}</p>
            {isGovernorateVisible(governorate.visible) ? (
              <Badge>{t("visibleYes")}</Badge>
            ) : (
              <Badge variant="secondary">{t("visibleNo")}</Badge>
            )}
          </div>
        </div>
      </section>

      <section className="rounded-xl border bg-card p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <CalendarDays className="h-5 w-5 text-primary" />
          <h2 className="font-semibold">{t("dates")}</h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">{t("createdAt")}</p>
            <p className="font-medium">{formatDate(governorate.created_at)}</p>
          </div>

          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">{t("updatedAt")}</p>
            <p className="font-medium">{formatDate(governorate.updated_at)}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
