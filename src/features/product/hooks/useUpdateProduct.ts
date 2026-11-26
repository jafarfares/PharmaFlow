import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { getApiErrorMessage, notifyError, notifySuccess } from "@/lib/notify";
import { UpdateProduct } from "@/features/product/api/patch-product/update-product";
import type { UpdateProductVariables } from "@/features/product/types/update-product-type";
import { queryKeys } from "@/lib/query-keys";

export default function useUpdateProduct() {
  const queryClient = useQueryClient();
  const t = useTranslations("Toasts");
  return useMutation({
    mutationFn: (variables: UpdateProductVariables) => UpdateProduct(variables),
    onSuccess: async (_result, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: queryKeys.products.all,
        }),
        queryClient.invalidateQueries({
          queryKey: queryKeys.products.detail(variables.id),
        }),
      ]);
      notifySuccess(t("productUpdated"));
    },
    onError: (error) => {
      notifyError(getApiErrorMessage(error, t("productUpdateFailed")));
    },
  });
}
