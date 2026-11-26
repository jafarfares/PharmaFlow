// Mirrors OrganzitionResource from the Staff OpenAPI spec.
export type OrganizationType = "pharmacy" | "warehouse" | "supplier";

export interface OrganizationGovernorate {
  id: number;
  name: string;
}

export interface OrganizationDetails {
  id: number;
  name: string;
  license_number: string;
  status: string;
  license_expiry_date: string | null;
  latitude: string;
  longitude: string;
  reject_reason: string;
  reviewed_at: string;
  governorate: OrganizationGovernorate | null;
}

export interface Organization {
  id: number;
  admin_name: string;
  admin_email: string;
  account_status: string;
  type: string;
  organization: OrganizationDetails | null;
  created_at: string | null;
  updated_at: string | null;
}

export interface OrganizationsResponse {
  data: Organization[];
  meta?: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}

export interface OrganizationsFilters {
  page?: number;
  search?: string;
  status?: number;
  type?: OrganizationType;
  per_page?: number;
}

// UpdateOrganzitionRequest
export interface UpdateOrganizationPayload {
  name?: string;
  license_number?: string;
  governorate_id?: number;
  license_expiry_date?: string;
  latitude?: number | null;
  longitude?: number | null;
}

// ReviewOrganizationRequest. OrganiztionStatusEnum is integer 0|1|2 and its
// meaning is not documented.
export interface ReviewOrganizationPayload {
  status: number;
  reject_reason?: string | null;
}

export interface GovernorateOption {
  id: number;
  name: string;
}
