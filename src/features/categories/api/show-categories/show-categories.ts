import api from "@/lib/axios/client";
import type { CategoryDetails } from "@/features/categories/types/show-categories-type";

export async function ShowCategories(id: number): Promise<CategoryDetails> {
  const response = await api.get<unknown>(`/api/staff/category/${id}`);
  let category: unknown = response.data;

  while (
    category !== null &&
    typeof category === "object" &&
    !Array.isArray(category) &&
    "data" in category
  ) {
    category = category.data;
  }

  if (Array.isArray(category)) category = category[0];
  if (!category || typeof category !== "object") {
    throw new Error("The category response did not contain a category.");
  }

  return category as CategoryDetails;
}