export interface CategoryMedia {
  id: number;
  type: string;
  url: string;
  is_primary: boolean;
}

export interface CategoryDetails {
  id: number;
  name: string;
  media?: CategoryMedia[] | null;
  created_at: string;
  updated_at: string;
}