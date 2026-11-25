export interface CategoryMedia {
  id: number;
  type: string;
  url: string;
  is_primary: boolean;
}

export interface Category {
  id: number;
  name: string;
  media: CategoryMedia[];
  created_at: string;
  updated_at: string;
}

export interface CategoryPaginationMeta {
  current_page: number;
  from: number | null;
  last_page: number;
  per_page: number;
  to: number | null;
  total: number;
}

export interface CategoriesResponse {
  data: Category[];
  links: {
    first: string | null;
    last: string | null;
    prev: string | null;
    next: string | null;
  };
  meta: CategoryPaginationMeta;
}