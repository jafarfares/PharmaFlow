"use client";

import { useTranslations } from "next-intl";
import type { UseQueryResult } from "@tanstack/react-query";

import { Link } from "@/i18n/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import useGetProduct from "@/features/product/hooks/useGetProducts";
import useGetCategories from "@/features/categories/hooks/useGetCategories";
import useGetManufacturer from "@/features/manufacturer/hooks/useGetManufacturer";
import useGetNotifications from "@/features/notification/hooks/useGetNotifications";
import useGetUnreadNotificationCount from "@/features/notification/hooks/useGetUnreadNotificationCount";

interface StatProps {
  label: string;
  href: string;
  value: number | undefined;
  query: Pick<UseQueryResult, "isPending" | "isError">;
}

function Stat({ label, href, value, query }: StatProps) {
  return (
    <Link
      href={href}
      className="rounded-xl border bg-card p-4 transition-colors hover:bg-muted/50"
    >
      <p className="text-sm text-muted-foreground">{label}</p>
      <div className="mt-2 text-2xl font-semibold tabular-nums">
        {query.isPending ? (
          <Skeleton className="h-8 w-16" />
        ) : query.isError ? (
          "—"
        ) : (
          (value ?? 0).toLocaleString()
        )}
      </div>
    </Link>
  );
}

/** Live counts for the home page, read from the `meta.total` of each list. */
export default function StatusOverview() {
  const t = useTranslations("Home.stats");

  // One row per list is enough: only `meta.total` is used.
  const products = useGetProduct(1, 1);
  const categories = useGetCategories(1, 1);
  const manufacturers = useGetManufacturer(1, 1);
  const notifications = useGetNotifications(1, 1);
  const unread = useGetUnreadNotificationCount();

  return (
    <section aria-label={t("title")} className="space-y-3">
      <h2 className="text-lg font-medium">{t("title")}</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <Stat label={t("products")} href="/products" query={products} value={products.data?.meta?.total} />
        <Stat label={t("categories")} href="/categories" query={categories} value={categories.data?.meta?.total} />
        <Stat label={t("manufacturers")} href="/manufacturers" query={manufacturers} value={manufacturers.data?.meta?.total} />
        <Stat label={t("notifications")} href="/notifications" query={notifications} value={notifications.data?.meta?.total} />
        <Stat label={t("unread")} href="/notifications/my" query={unread} value={unread.data} />
      </div>
    </section>
  );
}
