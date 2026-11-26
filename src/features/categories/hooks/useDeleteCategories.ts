import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { DeleteCategories } from "@/features/categories/api/delete-categories/delete-categories";
import { queryKeys } from "@/lib/query-keys";
import { getApiErrorMessage, notifyError, notifySuccess } from "@/lib/notify";

export default function useDeleteCategories() {
  const queryClient = useQueryClient();
  const t = useTranslations("CategoryDelete");

  return useMutation({
    mutationFn: DeleteCategories,

    onSuccess: () => {
      notifySuccess(t("success"));
      queryClient.invalidateQueries({ queryKey: queryKeys.categories.all });
    },

    onError: (error) => {
      notifyError(getApiErrorMessage(error, t("error")));
    },
  });
}
