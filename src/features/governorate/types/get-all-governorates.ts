export interface Governorate {
  id: number;
  name: string;
  visible: boolean | number | string;
  deleted_at: string | null;
  created_at: string | null;
  updated_at: string | null;
}

export interface GovernoratesResponse {
  current_page: number;
  data: Governorate[];
  first_page_url: string | null;
  from: number | null;
  last_page: number;
  last_page_url: string | null;
  next_page_url: string | null;
  path: string | null;
  per_page: number;
  prev_page_url: string | null;
  to: number | null;
  total: number;
}
