"use client";

import { Bell } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import useGetUnreadNotificationCount from "@/features/notification/hooks/useGetUnreadNotificationCount";

export default function NotificationBell() {
  const t = useTranslations("Notifications");
  const { data: unreadCount = 0 } = useGetUnreadNotificationCount();

  return (
    <Button
      variant="outline"
      size="icon"
      className="relative"
      aria-label={
        unreadCount > 0
          ? t("bellLabelUnread", { count: unreadCount })
          : t("My Notifications")
      }
      nativeButton={false}
      render={<Link href="/notifications/my" />}
    >
      <Bell className="size-4" />

      {unreadCount > 0 && (
        <span className="absolute -end-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-semibold leading-none text-white">
          {unreadCount > 99 ? "99+" : unreadCount}
        </span>
      )}
    </Button>
  );
}
