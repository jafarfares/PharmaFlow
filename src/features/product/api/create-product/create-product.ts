import api from "@/lib/axios/client";
import type { CreateProductPayload } from "@/features/product/types/create-product-type";

export async function CreateProduct(data: CreateProductPayload) {
  const body = new FormData();
  body.append("name", data.name);
  body.append("category_id", String(data.category_id));
  body.append("manufacturer_id", String(data.manufacturer_id));
  body.append("scientific_name", data.scientific_name);
  body.append("compound", data.compound);
  body.append("dosage", data.dosage);
  body.append("dosage_form", data.dosage_form);
  body.append("is_active", data.is_active ? "1" : "0");

  if (data.brand_name) body.append("brand_name", data.brand_name);
  if (data.description) body.append("description", data.description);
  if (data.primary_index !== undefined) {
    body.append("primary_index", String(data.primary_index));
  }
  data.images.forEach((image) => body.append("images[]", image));

  const response = await api.post("/api/staff/product", body, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
}
