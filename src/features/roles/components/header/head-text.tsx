"use client";

import { useTranslations } from "next-intl";

export function HeadText() {
  const t = useTranslations("roles");

  return (
    <main>
      <h2 className="text-xl font-semibold">{t("Roles")}</h2>
      <p className="text-sm text-muted-foreground">
        {t("Manage roles and their permissions")}
      </p>
    </main>
  );
}
