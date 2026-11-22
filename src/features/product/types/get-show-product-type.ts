export interface ProductMedia {
  id: number;
  type: string;
  url: string;
  is_primary: boolean;
}

export interface ShowProductResponse {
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
  };

  category: {
    id: number;
    name: string;
  };

  media: ProductMedia[];
}