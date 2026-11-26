import { useQuery } from "@tanstack/react-query";
import { ShowCategories } from "@/features/categories/api/show-categories/show-categories";
import type { CategoryDetails } from "@/features/categories/types/show-categories-type";
import { queryKeys } from "@/lib/query-keys";

export default function useShowCategories(id: number) {
  return useQuery<CategoryDetails>({
    queryKey: queryKeys.categories.detail(id),
    queryFn: () => ShowCategories(id),
    enabled: Number.isInteger(id) && id > 0,
  });
}