import api from "@/lib/axios/client";
import type { CreateRoleFormValues } from "@/features/roles/components/create/schema/create-role.schema";

export async function createRole(
  data: CreateRoleFormValues
): Promise<unknown> {
  const response = await api.post<unknown>("/api/staff/role", data);

  return response.data;
}