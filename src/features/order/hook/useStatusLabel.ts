"use client";

import { useTranslations } from "next-intl";

export default function useStatusLabel() {
  const t = useTranslations("Orders");

  return (status: string) =>
    /^\d+$/.test(status) ? t("statusValue", { value: status }) : status;
}
