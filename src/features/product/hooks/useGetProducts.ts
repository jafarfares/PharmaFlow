import { GetProduct } from "@/features/product/api/get-all-products/get-products";
import { useQuery } from "@tanstack/react-query";
import { ProductsResponse } from "@/features/product/types/get-all-products-type";
import { queryKeys } from "@/lib/query-keys";
export default function useGetProduct(page: number, perPage: number = 10, search = "") {
  return useQuery<ProductsResponse>({
    queryKey: queryKeys.products.list(page, perPage, search),
    queryFn: () => GetProduct(page, perPage, search),
    placeholderData: (previousData) => previousData,
  });
}
