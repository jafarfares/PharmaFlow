"use client";

import { useParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useQuery } from "@tanstack/react-query";
import FullPageLoader from "@/components/shared/Loading/FullPageLoader";
import api from "@/lib/axios/client";
import UpdateRole from "@/features/roles/components/update/update-role";
import type { Role } from "@/features/roles/types/role.type";

type RoleResponse = Role | { data: Role };

export default function UpdateRolesPage() {
  const t = useTranslations("UpdateRole");
  const { id } = useParams<{ id: string }>();
  const roleId = Number(id);
  const isValidId = Number.isInteger(roleId) && roleId > 0;
  const roleQuery = useQuery({
    queryKey: ["role", roleId],
    queryFn: async () => {
      const response = await api.get<RoleResponse>(`/api/staff/role/${roleId}`);
      return "data" in response.data ? response.data.data : response.data;
    },
    enabled: isValidId,
  });

  if (!isValidId) return <p className="p-6">{"معرّف الدور غير صالح."}</p>;
  if (roleQuery.isPending) return <FullPageLoader />;
  if (roleQuery.error || !roleQuery.data) {
    return <p role="alert" className="p-6 text-red-500">{"تعذر تحميل بيانات الدور."}</p>;
  }

  const role = { ...roleQuery.data, permissions: roleQuery.data.permissions ?? [] };
  return <UpdateRole role={role} permissions={role.permissions} />;
}
