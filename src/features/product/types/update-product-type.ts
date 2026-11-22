
export interface UpdateProductPayload {
  name?: string;
  category_id?: number;
  manufacturer_id?: number;
  scientific_name?: string;
  brand_name?: string;
  compound?: string;
  dosage?: string;
  dosage_form?: string;
  description?: string;
  is_active?: boolean;
  primary_index?: number | null;
  images?: File[];
  removed_image_ids?: number[];
}

export interface UpdateProductVariables {
  id: number;
  data: UpdateProductPayload;
}
