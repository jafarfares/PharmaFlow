"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocale } from "next-intl";
import { toast } from "@/components/ui/toast";
import { DeleteManufacturer } from "@/features/manufacturer/api/delete-manufacturer/delete-manufacturer";

export default function useDeleteManufacturer() {
  const queryClient = useQueryClient();
  const locale = useLocale();
  const isArabic = locale === "ar";

  return useMutation({
    mutationFn: (id: number) => DeleteManufacturer(id),

    onSuccess: () => {
      toast.add({
        type: "success",
        description: isArabic
          ? "تم الحذف بنجاح"
          : "Manufacturer deleted successfully.",
        priority: "high",
      });

      queryClient.invalidateQueries({
        queryKey: ["manufacturers"],
      });
    },

    onError: (error) => {
      console.error("Delete Manufacturer Error:", error);

      toast.add({
        type: "error",
        description: isArabic
          ? "لم يتم الحذف"
          : "Manufacturer could not be deleted.",
        priority: "high",
      });
    },
  });
}