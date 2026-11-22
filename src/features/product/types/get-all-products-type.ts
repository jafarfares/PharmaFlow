
export interface Products {
  id: number;
}

export interface PaginationLink {
  url: string | null;
  label: string;
  page: number | null;
  active: boolean;
}

export interface ProductsResponse {
  data: Product[];

  links: {
    first: string;
    last: string;
    prev: string | null;
    next: string | null;
  };

  meta: {
    current_page: number;
    from: number | null;
    last_page: number;
    links: PaginationLink[];
    path: string;
    per_page: number;
    to: number | null;
    total: number;
  };
}







export interface Product {
  id: number;
  name: string;
  category_id: number;
  manufacturer_id: number;
  scientific_name: string;
  brand_name: string;
  sku: string;
  compound: string;
  dosage: string;
  dosage_form: string;
  is_active: boolean;
  description: string;
  created_at: string;
  updated_at: string;

  manufacturer: {
    id: number;
    name: string;
    country: string;
    created_at: string;
    updated_at: string;
  };

  category: {
    id: number;
    name: string;
    created_at: string;
    updated_at: string;
  };

  media: {
    id: number;
    type: string;
    url: string;
    is_primary: boolean;
  }[];
}
