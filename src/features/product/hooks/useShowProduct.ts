import { useQuery } from "@tanstack/react-query";
import { ShowProduct } from "@/features/product/api/show-product/show-product";
import type { ShowProductResponse } from "@/features/product/types/get-show-product-type";
import { queryKeys } from "@/lib/query-keys";

export default function useShowProduct(id: number) {
  return useQuery<ShowProductResponse>({
    queryKey: queryKeys.products.detail(id),
    queryFn: () => ShowProduct(id),
    enabled: Number.isFinite(id) && id > 0,
  });
}