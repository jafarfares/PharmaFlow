
"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import UpdateCategories from "@/features/categories/api/patch-categories/update-categories";
import type { updateCategories } from "@/features/categories/types/update-categories-type";
import { toast } from "@/components/ui/toast";
import { useTranslations } from "next-intl";

export default function useUpdateCategories() {
  const t = useTranslations("CategoryDialogs");
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data: updateCategories;
    }) => UpdateCategories(id, data),

    onSuccess: () => {
        toast.add({
        type: "success",
        description: t("updated"),
        priority: "high",
      });
      queryClient.invalidateQueries({
        queryKey: ["categories"],
      });
    },

    onError: () => {
      toast.add({
        type: "error",
        description: t("updateFailed"),
        priority: "high",
      });
    },
    
  });
}
