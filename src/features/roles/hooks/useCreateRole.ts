
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createRole } from "@/features/roles/api/post-role/create-role";

export function useCreateRole() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createRole,

    onSuccess: async () => {
      // تحديث بيانات جدول الأدوار
      await queryClient.invalidateQueries({
        queryKey: ["roles"],
      });
    },
  });
}
