import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CreateCategories } from "@/features/categories/api/post-categories/create-categories";

export default function useCreateCategories() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: CreateCategories,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["categories"],
      });
    },
  });
}