"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { DeleteOrder } from "@/features/order/api/delete-order/delete-order";
import { getApiErrorMessage } from "@/features/order/utils/order-utils";
import { toast } from "@/components/ui/toast";

export default function useDeleteOrder() {
  const queryClient = useQueryClient();
  const t = useTranslations("Orders.delete");

  return useMutation({
    mutationFn: (id: number) => DeleteOrder(id),

    onSuccess: (_data, id) => {
      toast.add({ type: "success", description: t("success"), priority: "high" });
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.removeQueries({ queryKey: ["order", id] });
    },

    onError: (error) => {
      console.error("Delete Order Error:", error);
      toast.add({
        type: "error",
        description: getApiErrorMessage(error) ?? t("error"),
        priority: "high",
      });
    },
  });
}
