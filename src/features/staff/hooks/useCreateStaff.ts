"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";

import CreateStaff from "@/features/staff/api/Create/url/createStaff";
import { getApiErrorMessage, notifyError, notifySuccess } from "@/lib/notify";
import { queryKeys } from "@/lib/query-keys";

export function useCreateStaff() {
  const queryClient = useQueryClient();
  const t = useTranslations("Toasts");

  return useMutation({
    mutationFn: CreateStaff,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.staff.all });
      notifySuccess(t("staffCreated"));
    },
    onError: (error) => {
      notifyError(getApiErrorMessage(error, t("staffCreateFailed")));
    },
  });
}
