"use client";

import { useTranslations } from "next-intl";
import { ORGANIZATION_TYPES } from "@/features/organization/utils/organization-utils";

// Status meanings (OrganiztionStatusEnum 0|1|2) are undocumented, so numeric
// statuses are shown as "Status N" and anything else as returned by the API.
export default function useOrganizationLabels() {
  const t = useTranslations("Establishments");

  return {
    typeLabel: (type: string) =>
      (ORGANIZATION_TYPES as readonly string[]).includes(type)
        ? t(`types.${type as (typeof ORGANIZATION_TYPES)[number]}`)
        : type,
    statusLabel: (status: string) =>
      /^\d+$/.test(status) ? t("statusValue", { value: status }) : status,
  };
}
