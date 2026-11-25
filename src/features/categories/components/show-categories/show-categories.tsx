"use client";

import { useLocale } from "next-intl";
import type { CategoryDetails } from "@/features/categories/types/show-categories-type";
import FullPageLoader from "@/components/shared/Loading/FullPageLoader";
import ErrorView from "@/components/shared/error/Error";
import useShowCategories from "@/features/categories/hook/useShowCategories";

interface CategoryDetailsProps {
  id: number;
}

export default function CategoryDetailsContainer({ id }: CategoryDetailsProps) {
  const { data: category, isPending, isError } = useShowCategories(id);

  if (!Number.isInteger(id) || id <= 0) {
    return <ErrorView message="Invalid category ID." />;
  }

  if (isPending) return <FullPageLoader />;
  if (isError || !category) {
    return <ErrorView message="Failed to load category details." />;
  }

  return <CategoryDetailsView category={category} />;
}

function CategoryDetailsView({ category }: { category: CategoryDetails }) {
  const locale = useLocale();
  const isArabic = locale === "ar";
  const media = Array.isArray(category.media) ? category.media : [];
  const primaryImage = media.find((item) => item.is_primary) ?? media[0];
  const labels = isArabic
    ? {
        title: "\u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u062A\u0635\u0646\u064A\u0641",
        description: "\u0639\u0631\u0636 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062A\u0635\u0646\u064A\u0641 \u0648\u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u0645\u0631\u062A\u0628\u0637\u0629 \u0628\u0647.",
        image: "\u0627\u0644\u0635\u0648\u0631\u0629",
        noImage: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0635\u0648\u0631\u0629",
        information: "\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u062A\u0635\u0646\u064A\u0641",
        id: "\u0627\u0644\u0645\u0639\u0631\u0641",
        name: "\u0627\u0644\u0627\u0633\u0645",
        mediaCount: "\u0639\u062F\u062F \u0627\u0644\u0648\u0633\u0627\u0626\u0637",
        createdAt: "\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0625\u0646\u0634\u0627\u0621",
        updatedAt: "\u0622\u062E\u0631 \u062A\u062D\u062F\u064A\u062B",
      }
    : {
        title: "Category details",
        description: "Category information and its image.",
        image: "Image",
        noImage: "No image available",
        information: "Category information",
        id: "ID",
        name: "Name",
        mediaCount: "Media count",
        createdAt: "Created at",
        updatedAt: "Updated at",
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
          {primaryImage?.url ? (
            <div className="flex aspect-square items-center justify-center overflow-hidden rounded-lg bg-muted">
              <img
                src={primaryImage.url}
                alt={category.name}
                className="h-full w-full object-contain"
              />
            </div>
          ) : (
            <div className="flex aspect-square items-center justify-center rounded-lg bg-muted text-sm text-muted-foreground">
              {labels.noImage}
            </div>
          )}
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