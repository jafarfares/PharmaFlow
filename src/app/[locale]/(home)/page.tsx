"use client";

import {
  Bell,
  Boxes,
  Building2,
  Factory,
  GalleryHorizontal,
  KeyRound,
  MapPin,
  ShoppingCart,
  Tags,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import StatusOverview from "@/features/home/components/status-overview";

const SECTIONS: { key: string; href: string; icon: LucideIcon; tone: string }[] = [
  { key: "establishments", href: "/establishments", icon: Building2, tone: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400" },
  { key: "orders", href: "/orders", icon: ShoppingCart, tone: "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-400" },
  { key: "products", href: "/products", icon: Boxes, tone: "bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-400" },
  { key: "categories", href: "/categories", icon: Tags, tone: "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-400" },
  { key: "manufacturers", href: "/manufacturers", icon: Factory, tone: "bg-teal-100 text-teal-700 dark:bg-teal-500/15 dark:text-teal-400" },
  { key: "slider", href: "/slider", icon: GalleryHorizontal, tone: "bg-pink-100 text-pink-700 dark:bg-pink-500/15 dark:text-pink-400" },
  { key: "notifications", href: "/notifications", icon: Bell, tone: "bg-orange-100 text-orange-700 dark:bg-orange-500/15 dark:text-orange-400" },
  { key: "governorates", href: "/governorates", icon: MapPin, tone: "bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-400" },
  { key: "staff", href: "/staff", icon: UsersRound, tone: "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-400" },
  { key: "roles", href: "/roles", icon: KeyRound, tone: "bg-slate-200 text-slate-700 dark:bg-slate-500/20 dark:text-slate-300" },
];

export default function HomePage() {
  const t = useTranslations("Home");
  const tNav = useTranslations("sidebar");

  return (
    <div className="space-y-6 p-4 sm:p-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">{t("title")}</h1>
        <p className="text-sm text-muted-foreground">{t("subtitle")}</p>
      </header>

      <StatusOverview />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {SECTIONS.map(({ key, href, icon: Icon, tone }) => (
          <Link
            key={key}
            href={href}
            className="group flex items-center gap-3 rounded-xl border bg-card p-4 transition-colors hover:bg-muted/50"
          >
            <span className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${tone}`}>
              <Icon className="size-5" />
            </span>
            <span className="font-medium capitalize">{tNav(key)}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
