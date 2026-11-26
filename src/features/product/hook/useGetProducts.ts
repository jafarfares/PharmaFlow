import { GetProduct } from "@/features/product/api/get-all-products/get-products";
import { useQuery } from "@tanstack/react-query";
import { ProductsResponse } from "@/features/product/types/get-all-products-type";
export default function useGetProduct(page: number, perPage: number = 10) {
  return useQuery<ProductsResponse>({
    queryKey: ["products", page, perPage],
    queryFn: () => GetProduct(page, perPage),
    placeholderData: (previousData) => previousData,
  });
}
