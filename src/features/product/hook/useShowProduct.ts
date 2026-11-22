import { useQuery } from "@tanstack/react-query";
import { ShowProduct } from "@/features/product/api/show-product/show-product";
import type { ShowProductResponse } from "@/features/product/types/get-show-product-type";

export default function useShowProduct(id: number) {
  return useQuery<ShowProductResponse>({
    queryKey: ["product", id],
    queryFn: () => ShowProduct(id),
    enabled: Number.isFinite(id) && id > 0,
  });
}