"use client";

import { useMutation,useQueryClient  } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { getApiErrorMessage, notifyError, notifySuccess } from "@/lib/notify";
import { Delete } from "../api/Delete/url/delete";
import { queryKeys } from "@/lib/query-keys";

export function useDeleteStaff() {
    const queryClient = useQueryClient();
  const t = useTranslations("Toasts");

    return useMutation({
        mutationFn:(id:number)=>Delete(id),
        onSuccess:()=>{
            queryClient.invalidateQueries({
                queryKey: queryKeys.staff.all,
            });
            notifySuccess(t("staffDeleted"));
        },
        onError: (error) => {
            notifyError(getApiErrorMessage(error, t("staffDeleteFailed")));
        },
    });
   
}
