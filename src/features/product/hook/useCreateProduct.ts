import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CreateProduct } from "@/features/product/api/create-product/create-product";

export default function useCreateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: CreateProduct,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
}
