import { useQuery } from "@tanstack/react-query";
import { ShowCategories } from "@/features/categories/api/show-categories/show-categories";
import type { CategoryDetails } from "@/features/categories/types/show-categories-type";

export default function useShowCategories(id: number) {
  return useQuery<CategoryDetails>({
    queryKey: ["categories", "detail", id],
    queryFn: () => ShowCategories(id),
    enabled: Number.isInteger(id) && id > 0,
  });
}