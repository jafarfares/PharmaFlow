"use client";
import { useLocale, useTranslations } from "next-intl";
import * as React from "react";
import {
  Truck,
} from "lucide-react";
import {data} from "@/layout/Sidebar/config/navgation"

import { NavMain } from "@/layout/Sidebar/components/nav-main";
import { NavUser } from "@/layout/Sidebar/components/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const t = useTranslations("Shell");
  const locale = useLocale();
   

  return (
    <Sidebar
      {...props}
      variant="sidebar"
      side={locale === "ar" ? "right" : "left"}
      className="w-60"
    >
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" render={<a href="#" />}>
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                <Truck className="size-4" />
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{t("PharmaLink")}</span>
                <span className="truncate text-xs">{t("enterprise")}</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser  />
      </SidebarFooter>
    </Sidebar>
  );
}
