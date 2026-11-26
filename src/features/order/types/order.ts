// Mirrors OrderResource / OrderItemResource from the Staff OpenAPI spec.
export interface OrderParty {
  id: string | number;
  name: string;
}

export interface OrderDelivery {
  country: string | null;
  longitude: string | null;
  latitude: string | null;
}

export interface OrderItem {
  id: number;
  product: { id: string | number; name: string };
  inventory_id: number;
  quantity: number;
  unit_price: string;
  subtotal: string;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface Order {
  id: number;
  code: string | null;
  status: string;
  buyer: OrderParty;
  seller: OrderParty;
  placed_by: OrderParty;
  delivery: OrderDelivery;
  notes: string | null;
  // `items` is not in the spec's `required` list, so it may be absent.
  items?: OrderItem[];
  created_at: string;
  updated_at: string;
}

// The spec documents only { data }; meta is read if the backend sends it.
export interface OrdersResponse {
  data: Order[];
  meta?: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}

export interface OrdersFilters {
  status?: number;
  seller_id?: number;
  buyer_id?: number;
  placed_by?: number;
  per_page?: number;
  page?: number;
}
