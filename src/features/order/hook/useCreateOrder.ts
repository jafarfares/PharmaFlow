"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { CreateOrder } from "@/features/order/api/create-order/create-order";
import type { CreateOrderPayload } from "@/features/order/types/create-order";
import { getApiErrorMessage } from "@/features/order/utils/order-utils";
import { toast } from "@/components/ui/toast";

export default function useCreateOrder() {
  const queryClient = useQueryClient();
  const t = useTranslations("Orders.create");

  return useMutation({
    mutationFn: (data: CreateOrderPayload) => CreateOrder(data),

    onSuccess: () => {
      toast.add({ type: "success", description: t("success"), priority: "high" });
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },

    onError: (error) => {
      console.error("Create Order Error:", error);
      toast.add({
        type: "error",
        description: getApiErrorMessage(error) ?? t("error"),
        priority: "high",
      });
    },
  });
}
