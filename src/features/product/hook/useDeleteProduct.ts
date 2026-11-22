import { DeleteProduct } from "@/features/product/api/delete-product/delete-product";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export default function useDeleteProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => DeleteProduct(id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["products"],
      });
    },
  });
}