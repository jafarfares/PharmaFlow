"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { CreateOrder } from "@/features/order/api/create-order/create-order";
import type { CreateOrderPayload } from "@/features/order/types/create-order";
import { queryKeys } from "@/lib/query-keys";
import { notifySuccess, notifyError, getApiErrorMessage } from "@/lib/notify";

export default function useCreateOrder() {
  const queryClient = useQueryClient();
  const t = useTranslations("Orders.create");

  return useMutation({
    mutationFn: (data: CreateOrderPayload) => CreateOrder(data),

    onSuccess: () => {
      notifySuccess(t("success"));
      queryClient.invalidateQueries({ queryKey: queryKeys.orders.all });
    },

    onError: (error) => {
      notifyError(getApiErrorMessage(error, t("error")));
    },
  });
}
