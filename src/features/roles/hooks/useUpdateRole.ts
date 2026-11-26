import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { getApiErrorMessage, notifyError, notifySuccess } from "@/lib/notify";
import { UpdateRole } from "@/features/roles/api/patch-role/update-role";
import type { UpdateRoleProps } from "@/features/roles/api/patch-role/update-role";

export default function useUpdateRole() {
  const queryClient = useQueryClient();
  const t = useTranslations("Toasts");
  return useMutation({
    mutationFn: (input: UpdateRoleProps) => UpdateRole(input),
    onSuccess: async (_data, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["roles"] }),
        queryClient.invalidateQueries({ queryKey: ["role", variables.id] }),
      ]);
      notifySuccess(t("roleUpdated"));
    },
    onError: (error) => {
      notifyError(getApiErrorMessage(error, t("roleUpdateFailed")));
    },
  });
}
