import { useMutation } from "@tanstack/react-query";
import Logout from "@/features/auth/logout/api/logout";
import { useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { toast } from "@/components/ui/toast";
import { removeAccessToken } from "@/lib/axios/token";

export function useLogout() {
  const router = useRouter();
  const t = useTranslations("Login");

  return useMutation({
    mutationFn: Logout,

    onSuccess: () => {
      removeAccessToken();
      toast.add({
        type: "success",
        description: t("loggedOut"),
        priority: "high",
      });
      router.replace("/login");
    },

    onError: () => {
      toast.add({
        type: "error",
        description: t("logoutFailed"),
        priority: "high",
      });
    },
  });
}
