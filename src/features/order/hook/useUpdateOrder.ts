"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { UpdateOrder } from "@/features/order/api/update-order/update-order";
import type { UpdateOrderPayload } from "@/features/order/types/update-order";
import { getApiErrorMessage } from "@/features/order/utils/order-utils";
import { toast } from "@/components/ui/toast";

export default function useUpdateOrder(id: number) {
  const queryClient = useQueryClient();
  const t = useTranslations("Orders.update");

  return useMutation({
    mutationFn: (data: UpdateOrderPayload) => UpdateOrder(id, data),

    onSuccess: () => {
      toast.add({ type: "success", description: t("success"), priority: "high" });
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["order", id] });
    },

    onError: (error) => {
      console.error("Update Order Error:", error);
      toast.add({
        type: "error",
        description: getApiErrorMessage(error) ?? t("error"),
        priority: "high",
      });
    },
  });
}
