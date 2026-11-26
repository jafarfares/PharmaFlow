import api from "@/lib/axios/client";
import type {
  GovernorateOption,
  Organization,
  OrganizationsFilters,
  OrganizationsResponse,
  ReviewOrganizationPayload,
  UpdateOrganizationPayload,
} from "@/features/organization/types/organization";

export async function GetOrganizations(filters: OrganizationsFilters = {}) {
  const response = await api.get<OrganizationsResponse>(
    "/api/staff/organization",
    { params: filters }
  );
  return response.data;
}

export async function ShowOrganization(id: number): Promise<Organization> {
  const response = await api.get<Organization>(`/api/staff/organization/${id}`);
  return response.data;
}

export async function UpdateOrganization(
  id: number,
  data: UpdateOrganizationPayload
) {
  const response = await api.patch<{ message: string }>(
    `/api/staff/organization/${id}`,
    data
  );
  return response.data;
}

export async function DeleteOrganization(id: number) {
  const response = await api.delete<{ message: string }>(
    `/api/staff/organization/${id}`
  );
  return response.data;
}

export async function ReviewOrganization(
  id: number,
  data: ReviewOrganizationPayload
) {
  const response = await api.post<{ message: string }>(
    `/api/staff/organization/${id}/review`,
    data
  );
  return response.data;
}

// governorate_id candidates: GET /api/staff/governorate (per_page max 100)
export async function GetGovernorateOptions(): Promise<GovernorateOption[]> {
  const response = await api.get<{ data: GovernorateOption[] }>(
    "/api/staff/governorate",
    { params: { per_page: 100 } }
  );
  return response.data.data.map(({ id, name }) => ({ id, name }));
}
