import api from "@/lib/axios/client";
import type { ProductLookup } from "@/features/product/types/create-product-type";

function toLookupList(payload: unknown): ProductLookup[] {
  if (Array.isArray(payload)) return payload as ProductLookup[];

  if (payload && typeof payload === "object") {
    const record = payload as Record<string, unknown>;
    if (Array.isArray(record.data)) return record.data as ProductLookup[];
    if (Array.isArray(record.categories)) return record.categories as ProductLookup[];
    if (Array.isArray(record.manufacturers)) return record.manufacturers as ProductLookup[];
    if (record.data && typeof record.data === "object") {
      return toLookupList(record.data);
    }
  }

  return [];
}

export async function GetProductCategories() {
  const response = await api.get("/api/staff/category");
  return toLookupList(response.data);
}

export async function GetProductManufacturers() {
  const response = await api.get("/api/staff/manufacturer");
  return toLookupList(response.data);
}
