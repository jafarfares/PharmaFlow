export interface ManufacturerMedia {
  id: number;
  type: string;
  url: string;
  is_primary: boolean;
}

export interface Manufacturer {
  id: number;
  name: string;
  country: string;
  media: ManufacturerMedia[];
  created_at: string;
  updated_at: string;
}