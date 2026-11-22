
export interface Permission {
  id: number;
  name: string;
  description: string;
}

export interface RoleDetail {
  id: number;
  name: string;
  is_admin: boolean;
  organization_type: string;
  organization_id: number;
  created_at: string;
  updated_at: string;
  permissions: Array<Permission & {
    created_at: string;
    updated_at: string;
    pivot: {
      role_id: number;
      permission_id: number;
    };
  }>;
}

export interface Role {
  id: number;
  name: string;
  is_admin: boolean;
  created_at: string;
  updated_at: string;
  organizationable_type: string;
  organizationable_id: number;
  permissions?: Permission[];
}

export interface PaginationLink {
  url: string | null;
  label: string;
  active: boolean;
}

export interface RolesResponse {
  current_page: number;
  data: Role[];
  first_page_url: string;
  from: number | null;
  last_page_url: string;
  last_page: number;
  links: PaginationLink[];
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number | null;
  total: number;
}
