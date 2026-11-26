"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocale } from "next-intl";
import { DeleteManufacturer } from "@/features/manufacturer/api/delete-manufacturer/delete-manufacturer";
import { queryKeys } from "@/lib/query-keys";
import { notifySuccess, notifyError } from "@/lib/notify";

export default function useDeleteManufacturer() {
  const queryClient = useQueryClient();
  const locale = useLocale();
  const isArabic = locale === "ar";

  return useMutation({
    mutationFn: (id: number) => DeleteManufacturer(id),

    onSuccess: () => {
      notifySuccess(isArabic
          ? "تم الحذف بنجاح"
          : "Manufacturer deleted successfully.");

      queryClient.invalidateQueries({
        queryKey: queryKeys.manufacturers.all,
      });
    },

    onError: (error) => {
      notifyError(isArabic
          ? "لم يتم الحذف"
          : "Manufacturer could not be deleted.");
    },
  });
}