"use client";

import MediaImage from "@/components/shared/media-image";
import { useLocale, useTranslations } from "next-intl";
import type { CategoryDetails } from "@/features/categories/types/show-categories-type";
import FullPageLoader from "@/components/shared/Loading/FullPageLoader";
import ErrorView from "@/components/shared/error/Error";
import useShowCategories from "@/features/categories/hooks/useShowCategories";

interface CategoryDetailsProps {
  id: number;
}

export default function CategoryDetailsContainer({ id }: CategoryDetailsProps) {
  const t = useTranslations("CategoryDialogs");
  const { data: category, isPending, isError } = useShowCategories(id);

  if (!Number.isInteger(id) || id <= 0) {
    return <ErrorView message={t("invalidCategoryId")} />;
  }

  if (isPending) return <FullPageLoader />;
  if (isError || !category) {
    return <ErrorView message={t("failedToLoadCategoryDetails")} />;
  }

  return <CategoryDetailsView category={category} />;
}

function CategoryDetailsView({ category }: { category: CategoryDetails }) {
  const locale = useLocale();
  const tDetails = useTranslations("CategoryDetails");
  const media = Array.isArray(category.media) ? category.media : [];
  const primaryImage = media.find((item) => item.is_primary) ?? media[0];
  const labels = {
    title: tDetails("title"),
    description: tDetails("description"),
    image: tDetails("image"),
    noImage: tDetails("noImage"),
    information: tDetails("information"),
    id: tDetails("id"),
    name: tDetails("name"),
    mediaCount: tDetails("mediaCount"),
    createdAt: tDetails("createdAt"),
    updatedAt: tDetails("updatedAt"),
  };

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (!value || Number.isNaN(date.getTime())) return value || "—";

    return new Intl.DateTimeFormat(locale, {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  return (
    <main className="mx-auto w-full max-w-6xl space-y-6 p-4 sm:p-6 lg:p-8">
      <div>
        <h1 className="text-2xl font-semibold">{labels.title}</h1>
        <p className="text-sm text-muted-foreground">{labels.description}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <section className="rounded-xl border bg-card p-4">
          <h2 className="mb-4 font-medium">{labels.image}</h2>
          <MediaImage
            src={primaryImage?.url}
            alt={category.name}
            aspect="aspect-square"
            priority
            className="rounded-lg border"
            fallback={
              <span className="text-sm text-muted-foreground">{labels.noImage}</span>
            }
          />
        </section>

        <section className="rounded-xl border bg-card p-5">
          <h2 className="mb-5 font-medium">{labels.information}</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <InfoItem label={labels.id} value={category.id} />
            <InfoItem label={labels.name} value={category.name} />
            <InfoItem label={labels.mediaCount} value={media.length} />
            <InfoItem label={labels.createdAt} value={formatDate(category.created_at)} />
            <InfoItem label={labels.updatedAt} value={formatDate(category.updated_at)} />
          </div>
        </section>
      </div>
    </main>
  );
}

function InfoItem({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) {
  return (
    <div className="space-y-1">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="break-words font-medium">{value}</p>
    </div>
  );
}