// Mirrors StoreOrderRequest from the Staff OpenAPI spec.
export interface CreateOrderItem {
  inventory_id: number;
  quantity: number;
  notes?: string | null;
}

export interface CreateOrderPayload {
  placed_by: number;
  seller_type: "supplier" | "warehouse";
  seller_id: number;
  idempotency_key: string;
  delivery_country?: string | null;
  longitude?: number | null;
  latitude?: number | null;
  notes?: string | null;
  items: CreateOrderItem[];
}
