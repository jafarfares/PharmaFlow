
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { getApiErrorMessage, notifyError, notifySuccess } from "@/lib/notify";
import { createRole } from "@/features/roles/api/post-role/create-role";
import { queryKeys } from "@/lib/query-keys";

export function useCreateRole() {
  const queryClient = useQueryClient();
  const t = useTranslations("Toasts");

  return useMutation({
    mutationFn: createRole,

    onSuccess: async () => {
      // تحديث بيانات جدول الأدوار
      await queryClient.invalidateQueries({
        queryKey: queryKeys.roles.all,
      });
      notifySuccess(t("roleCreated"));
    },
    onError: (error) => {
      notifyError(getApiErrorMessage(error, t("roleCreateFailed")));
    },
  });
}
