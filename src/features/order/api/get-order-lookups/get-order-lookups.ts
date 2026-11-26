import api from "@/lib/axios/client";
import type {
  LookupOption,
  SellerType,
} from "@/features/order/types/order-lookups";

interface StaffListResponse {
  data: { id: number; name: string }[];
}

interface OrganizationListResponse {
  data: {
    id: number;
    organization: { id: number; name: string } | null;
  }[];
}

// `placed_by` candidates: GET /api/staff/ (the staff list). per_page max is 100.
export async function GetPlacedByOptions(): Promise<LookupOption[]> {
  const response = await api.get<StaffListResponse>("/api/staff/", {
    params: { per_page: 100 },
  });
  return response.data.data.map(({ id, name }) => ({ id, name }));
}

// `seller_id` candidates: GET /api/staff/organization?type=supplier|warehouse.
// The seller is the organization record (`organization.id`), not the admin
// account that owns it (`id`) -- see the report; this is not stated in the spec.
export async function GetSellerOptions(
  type: SellerType
): Promise<LookupOption[]> {
  const response = await api.get<OrganizationListResponse>(
    "/api/staff/organization",
    { params: { type, per_page: 100 } }
  );
  return response.data.data.flatMap((item) =>
    item.organization
      ? [{ id: item.organization.id, name: item.organization.name }]
      : []
  );
}
