export interface Slider {
  id: number;
  title: string | null;
  requested_by: string;
  media_type: number;
  media_url: string;
  target_audience: string | null;
  status: number;
  reject_reason: string | null;
  start_date: string;
  end_date: string;
  is_active: number;
  created_at: string | null;
  updated_at: string | null;
}

export interface SlidersResponse {
  data: Slider[];
  links: {
    first: string | null;
    last: string | null;
    prev: string | null;
    next: string | null;
  };
  meta: {
    current_page: number;
    from: number | null;
    last_page: number;
    path: string | null;
    per_page: number;
    to: number | null;
    total: number;
  };
}
