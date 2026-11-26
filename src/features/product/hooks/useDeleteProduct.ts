import { DeleteProduct } from "@/features/product/api/delete-product/delete-product";
import { useTranslations } from "next-intl";
import { getApiErrorMessage, notifyError, notifySuccess } from "@/lib/notify";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query-keys";

export default function useDeleteProduct() {
  const queryClient = useQueryClient();
  const t = useTranslations("Toasts");

  return useMutation({
    mutationFn: (id: number) => DeleteProduct(id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.products.all,
      });
      notifySuccess(t("productDeleted"));
    },
    onError: (error) => {
      notifyError(getApiErrorMessage(error, t("productDeleteFailed")));
    },
  });
}