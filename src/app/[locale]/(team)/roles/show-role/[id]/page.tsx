"use client";

import { useParams } from "next/navigation";
import ShowRoleDetails from "@/features/roles/components/show-role/show-role";
import useShowRole from "@/features/roles/hooks/useShowRole";
import FullPageLoader from "@/components/shared/Loading/FullPageLoader";

export default function ShowRoles() {
  const { id } = useParams<{ id: string }>();
  const roleId = Number(id);
  const isValidId = Number.isInteger(roleId) && roleId > 0;
  const roleQuery = useShowRole(roleId);

  if (!isValidId) {
    return <p className="p-6 text-destructive">معرّف الدور غير صالح.</p>;
  }

  if (roleQuery.isPending) return <FullPageLoader />;

  if (roleQuery.error || !roleQuery.data) {
    return (
      <p role="alert" className="p-6 text-destructive">
        تعذر تحميل بيانات الدور.
      </p>
    );
  }

  return <ShowRoleDetails role={roleQuery.data} />;
}
