import { useMutation, useQueryClient } from "@tanstack/react-query";
import { UpdateProduct } from "@/features/product/api/patch-product/update-product";
import type { UpdateProductVariables } from "@/features/product/types/update-product-type";

export default function useUpdateProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (variables: UpdateProductVariables) => UpdateProduct(variables),
    onSuccess: async (_result, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["products"],
        }),
        queryClient.invalidateQueries({
          queryKey: ["product", variables.id],
        }),
      ]);
    },
  });
}
