"use client";

import { useTranslations } from "next-intl";

import type { HeaderProps } from "@/features/staff/types/staff.type";

export default function Header({ rows }: HeaderProps) {
  const t = useTranslations("Staff");

  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{t("title")}</h1>
        <p className="text-sm text-muted-foreground">{t("description")}</p>
      </div>

      <div className="text-sm text-muted-foreground">
        {t("count", { count: rows.length })}
      </div>
    </div>
  );
}
