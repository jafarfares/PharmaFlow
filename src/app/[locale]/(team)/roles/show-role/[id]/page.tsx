"use client";

import { useParams } from "next/navigation";
import { useTranslations } from "next-intl";
import ShowRoleDetails from "@/features/roles/components/show-role/show-role";
import useShowRole from "@/features/roles/hooks/useShowRole";
import FullPageLoader from "@/components/shared/Loading/FullPageLoader";

export default function ShowRoles() {
  const t = useTranslations("roles");
  const { id } = useParams<{ id: string }>();
  const roleId = Number(id);
  const isValidId = Number.isInteger(roleId) && roleId > 0;
  const roleQuery = useShowRole(roleId);

  if (!isValidId) {
    return <p className="p-6 text-destructive">{t("invalidId")}</p>;
  }

  if (roleQuery.isPending) return <FullPageLoader />;

  if (roleQuery.error || !roleQuery.data) {
    return (
      <p role="alert" className="p-6 text-destructive">
        {t("loadOneFailed")}
      </p>
    );
  }

  return <ShowRoleDetails role={roleQuery.data} />;
}
