"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import { UpdateManufacturer } from "@/features/manufacturer/api/patch-manufacturer/update-manufacturer";
import type { UpdateManufacturerPayload } from "@/features/manufacturer/types/update-manufacturer";
import { toast } from "@/components/ui/toast";

export default function useUpdateManufacturer(id: number) {
  const queryClient = useQueryClient();
  const t = useTranslations("Manufacturer.update");

  return useMutation({
    mutationFn: (data: UpdateManufacturerPayload) =>
      UpdateManufacturer(id, data),

    onSuccess: () => {
      toast.add({
        type: "success",
        description: t("success"),
        priority: "high",
      });

      queryClient.invalidateQueries({
        queryKey: ["manufacturers"],
      });

      queryClient.invalidateQueries({
        queryKey: ["manufacturer", id],
      });
    },

    onError: (error) => {
      console.error("Update Manufacturer Error:", error);

      toast.add({
        type: "error",
        description: t("error"),
        priority: "high",
      });
    },
  });
}