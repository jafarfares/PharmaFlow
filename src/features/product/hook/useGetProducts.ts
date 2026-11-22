import { GetProduct } from "@/features/product/api/get-all-products/get-products";
import { useQuery } from "@tanstack/react-query";
import { ProductsResponse } from "@/features/product/types/get-all-products-type";
export default function useGetProduct(page: number) {
  return useQuery<ProductsResponse>({
    queryKey: ["products", page],
    queryFn: () => GetProduct(page),
    placeholderData: (previousData) => previousData,
  });
}
