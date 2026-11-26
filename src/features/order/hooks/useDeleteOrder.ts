"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { DeleteOrder } from "@/features/order/api/delete-order/delete-order";
import { queryKeys } from "@/lib/query-keys";
import { notifySuccess, notifyError, getApiErrorMessage } from "@/lib/notify";

export default function useDeleteOrder() {
  const queryClient = useQueryClient();
  const t = useTranslations("Orders.delete");

  return useMutation({
    mutationFn: (id: number) => DeleteOrder(id),

    onSuccess: (_data, id) => {
      notifySuccess(t("success"));
      queryClient.invalidateQueries({ queryKey: queryKeys.orders.all });
      queryClient.removeQueries({ queryKey: queryKeys.orders.detail(id) });
    },

    onError: (error) => {
      notifyError(getApiErrorMessage(error, t("error")));
    },
  });
}
