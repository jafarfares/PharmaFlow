import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { getApiErrorMessage, notifyError, notifySuccess } from "@/lib/notify";
import { CreateProduct } from "@/features/product/api/create-product/create-product";
import { queryKeys } from "@/lib/query-keys";

export default function useCreateProduct() {
  const queryClient = useQueryClient();
  const t = useTranslations("Toasts");

  return useMutation({
    mutationFn: CreateProduct,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.products.all });
      notifySuccess(t("productCreated"));
    },
    onError: (error) => {
      notifyError(getApiErrorMessage(error, t("productCreateFailed")));
    },
  });
}
