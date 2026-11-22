export interface CreateProductPayload {
  name: string;
  category_id: number;
  manufacturer_id: number;
  scientific_name: string;
  brand_name?: string;
  compound: string;
  dosage: string;
  dosage_form: string;
  is_active: boolean;
  description?: string;
  primary_index?: number;
  images: File[];
}

export interface ProductLookup {
  id: number;
  name: string;
}
