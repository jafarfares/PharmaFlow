import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { CreateCategories } from "@/features/categories/api/post-categories/create-categories";
import { queryKeys } from "@/lib/query-keys";
import { getApiErrorMessage, notifyError, notifySuccess } from "@/lib/notify";

export default function useCreateCategories() {
  const queryClient = useQueryClient();
  const t = useTranslations("CategoryDialogs");

  return useMutation({
    mutationFn: CreateCategories,

    onSuccess: () => {
      notifySuccess(t("categoryCreatedSuccessfully"));
      queryClient.invalidateQueries({ queryKey: queryKeys.categories.all });
    },

    onError: (error) => {
      notifyError(
        getApiErrorMessage(error, t("failedToCreateCategoryPleaseTry")),
      );
    },
  });
}
