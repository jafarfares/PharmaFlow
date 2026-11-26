"use client";

import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

export function HeadButton() {
  const t = useTranslations("roles");

  return <Button nativeButton={false} render={<Link href="/roles/create" />}>{t("createRole")}</Button>;
}
