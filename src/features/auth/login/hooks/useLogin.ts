"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

import { Login } from "@/features/auth/login/api/login";
import type { LoginRequest } from "@/features/auth/login/types/auth.types";

import { saveAccessToken } from "@/lib/axios/token";
import { toast } from "@/components/ui/toast";

import getLoginErrorMessage from "../utils/error/error";

export function useLogin() {
  const router = useRouter();
  const t = useTranslations("Login");

  return useMutation({
    mutationFn: (data: LoginRequest) => Login(data),

    onSuccess: (data) => {
      saveAccessToken(data.access_token);

      toast.add({
        type: "success",
        description: t("loggedIn"),
        priority: "high",
      });

      router.replace("/staff");
    },

    onError: (error) => {
      toast.add({
        type: "error",
        description: getLoginErrorMessage(error, t),
        priority: "high",
      });
    },
  });
}