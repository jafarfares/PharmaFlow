import { DeleteCategories } from "@/features/categories/api/delete-categories/delete-categories";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export default function useDeleteCategories() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: DeleteCategories,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["categories"],
      });
    },
  });
}