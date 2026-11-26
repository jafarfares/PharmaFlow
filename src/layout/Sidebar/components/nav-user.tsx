"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import ConfirmDeleteDialog from "@/components/shared/confirm-dialog";
import { LogOut } from "lucide-react";
import { useProfile } from "@/features/auth/profile/hooks/useProfile";
import { useLogout } from "@/features/auth/logout/hooks/useLogout";

import {
  Avatar,
  AvatarFallback,
} from "@/components/ui/avatar";

import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

export function NavUser() {
  const t = useTranslations("Shell");
  const {
    data,
    isPending,
    isError,
  } = useProfile();

  const { mutate: logout, isPending: isLoggingOut } = useLogout();
  const [confirmOpen, setConfirmOpen] = useState(false);

  if (isPending) {
    return <div className="px-2 py-3 text-sm">{t("loadingUser")}</div>;
  }

  if (isError || !data) {
    return <div className="px-2 py-3 text-sm">{t("unableToLoadUser")}</div>;
  }

  const initials = data.name
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <SidebarMenu className="gap-2">
      <SidebarMenuItem>
        <div className="flex items-center gap-3 px-2 py-2">
          <Avatar className="h-10 w-10 rounded-lg">
            <AvatarFallback className="rounded-lg">
              {initials}
            </AvatarFallback>
          </Avatar>

          <div className="grid flex-1 min-w-0 text-left text-sm leading-tight">
            <span className="truncate font-semibold">
              {data.name}
            </span>

            <span className="truncate text-xs text-muted-foreground">
              {data.email}
            </span>
          </div>
        </div>
      </SidebarMenuItem>

      <SidebarMenuItem>
        <SidebarMenuButton
          onClick={() => setConfirmOpen(true)}
          disabled={isLoggingOut}
          className="text-destructive hover:text-destructive hover:bg-destructive/10 flex justify-center items-center"
        >
          <LogOut className="size-4" />
          <span>
            {isLoggingOut ? t("loggingOut") : t("logOut")}
          </span>
        </SidebarMenuButton>
      </SidebarMenuItem>

      <ConfirmDeleteDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        isPending={isLoggingOut}
        title={t("logoutDialogTitle")}
        description={t("logoutDialogDescription")}
        confirmLabel={t("logOut")}
        pendingLabel={t("loggingOut")}
        onConfirm={() =>
          logout(undefined, { onSettled: () => setConfirmOpen(false) })
        }
      />
    </SidebarMenu>
  );
}
