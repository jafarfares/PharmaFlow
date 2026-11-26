import DeleteRole, {
  type DeleteRoleProps,
} from "@/features/roles/api/delete-role/delete-role";

import { useTranslations } from "next-intl";
import { getApiErrorMessage, notifyError, notifySuccess } from "@/lib/notify";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query-keys";

export function useDeleteRole() {
  const queryClient = useQueryClient();
  const t = useTranslations("Toasts");

  return useMutation({
    mutationFn: (id: DeleteRoleProps) => DeleteRole(id),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: queryKeys.roles.all,
      });
      notifySuccess(t("roleDeleted"));
    },
    onError: (error) => {
      notifyError(getApiErrorMessage(error, t("roleDeleteFailed")));
    },
  });
}