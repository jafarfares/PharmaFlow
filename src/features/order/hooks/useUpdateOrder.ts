"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { UpdateOrder } from "@/features/order/api/update-order/update-order";
import type { UpdateOrderPayload } from "@/features/order/types/update-order";
import { queryKeys } from "@/lib/query-keys";
import { notifySuccess, notifyError, getApiErrorMessage } from "@/lib/notify";

export default function useUpdateOrder(id: number) {
  const queryClient = useQueryClient();
  const t = useTranslations("Orders.update");

  return useMutation({
    mutationFn: (data: UpdateOrderPayload) => UpdateOrder(id, data),

    onSuccess: () => {
      notifySuccess(t("success"));
      queryClient.invalidateQueries({ queryKey: queryKeys.orders.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.orders.detail(id) });
    },

    onError: (error) => {
      notifyError(getApiErrorMessage(error, t("error")));
    },
  });
}
