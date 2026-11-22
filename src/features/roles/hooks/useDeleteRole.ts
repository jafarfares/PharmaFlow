import DeleteRole, {
  type DeleteRoleProps,
} from "@/features/roles/api/delete-role/delete-role";

import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useDeleteRole() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: DeleteRoleProps) => DeleteRole(id),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["roles"],
      });
    },
  });
}