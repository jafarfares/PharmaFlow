import { useQuery } from "@tanstack/react-query";
import {
  GetProductCategories,
  GetProductManufacturers,
} from "@/features/product/api/get-product-lookups";
import { queryKeys } from "@/lib/query-keys";

export default function useProductLookups() {
  return useQuery({
    queryKey: queryKeys.products.lookups,
    queryFn: async () => {
      const [categories, manufacturers] = await Promise.all([
        GetProductCategories(),
        GetProductManufacturers(),
      ]);
      return { categories, manufacturers };
    },
  });
}
