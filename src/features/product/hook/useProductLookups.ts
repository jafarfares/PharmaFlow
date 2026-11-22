import { useQuery } from "@tanstack/react-query";
import {
  GetProductCategories,
  GetProductManufacturers,
} from "@/features/product/api/get-product-lookups";

export default function useProductLookups() {
  return useQuery({
    queryKey: ["product-lookups"],
    queryFn: async () => {
      const [categories, manufacturers] = await Promise.all([
        GetProductCategories(),
        GetProductManufacturers(),
      ]);
      return { categories, manufacturers };
    },
  });
}
