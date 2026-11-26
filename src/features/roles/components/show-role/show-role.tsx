"use client";

import {
  ArrowLeft,
  ShieldCheck,
  Building2,
  KeyRound,
  CalendarDays,
  CalendarClock,
  Hash,
  UserRound,
  CheckCircle2,
} from "lucide-react";

import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { RoleDetail } from "@/features/roles/types/role.type";

type ShowRoleProps = {
  role: RoleDetail;
};

export default function ShowRole({ role }: ShowRoleProps) {
  const router = useRouter();
  const t = useTranslations("roles.show");
  const locale = useLocale();

  const formatDate = (date: string) => {
    return new Intl.DateTimeFormat(locale, {
      dateStyle: "medium",
      timeStyle: "medium",
    }).format(new Date(date));
  };

  const information = [
    {
      label: t("roleId"),
      value: role.id,
      icon: Hash,
    },
    {
      label: t("roleName"),
      value: role.name,
      icon: UserRound,
    },
    {
      label: t("organizationType"),
      value: role.organization_type,
      icon: Building2,
    },
    {
      label: t("organizationId"),
      value: role.organization_id,
      icon: Hash,
    },
  ];

  return (
    <main className="mx-auto w-full max-w-6xl space-y-6 p-4 sm:p-6 lg:p-8">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground">
            {t("breadcrumb")}
          </p>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {t("title")}
          </h1>

          <p className="text-sm text-muted-foreground">
            {t("description")}
          </p>
        </div>

        <Button
          variant="outline"
          onClick={() => router.push("/roles")}
        >
          <ArrowLeft className="size-4 rtl:rotate-180" />
          {t("back")}
        </Button>
      </div>

      {/* Role Summary */}
      <Card>
        <CardContent className="flex flex-wrap items-center justify-between gap-4 p-5">
          <div className="flex items-center gap-4">
            <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <ShieldCheck className="size-6" />
            </div>

            <div className="space-y-1">
              <h2 className="text-lg font-semibold">
                {role.name}
              </h2>

              <p className="text-sm text-muted-foreground">
                {role.organization_type} · {t("organizationNumber", { id: role.organization_id })}
              </p>
            </div>
          </div>

          <Badge variant={role.is_admin ? "default" : "secondary"}>
            {role.is_admin ? t("administrator") : t("regularRole")}
          </Badge>
        </CardContent>
      </Card>

      {/* Role Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="size-5" />
            {t("roleInformation")}
          </CardTitle>

          <CardDescription>
            {t("roleInformationDescription")}
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {information.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="min-w-0 rounded-xl border bg-muted/30 p-4"
                >
                  <div className="mb-3 flex items-center gap-2 text-muted-foreground">
                    <Icon className="size-4" />
                    <span className="text-xs">{item.label}</span>
                  </div>

                  <p className="break-words text-sm font-semibold">
                    {item.value}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4">
            <div className="flex items-center gap-3">
              <ShieldCheck className="size-5 text-muted-foreground" />

              <div>
                <p className="text-sm font-medium">
                  {t("systemAdministrator")}
                </p>

                <p className="text-xs text-muted-foreground">
                  {t("adminStatus")}
                </p>
              </div>
            </div>

            <Badge variant={role.is_admin ? "default" : "secondary"}>
              {role.is_admin ? t("enabled") : t("disabled")}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Permissions */}
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <CardTitle className="flex items-center gap-2">
                <KeyRound className="size-5" />
                {t("assignedPermissions")}
              </CardTitle>

              <CardDescription>
                {t("assignedPermissionsDescription")}
              </CardDescription>
            </div>

            <Badge variant="secondary">
              {t("permissionsCount", { count: role.permissions.length })}
            </Badge>
          </div>
        </CardHeader>

        <CardContent>
          {role.permissions.length === 0 ? (
            <div className="rounded-xl border border-dashed p-8 text-center">
              <KeyRound className="mx-auto mb-3 size-8 text-muted-foreground" />

              <p className="font-medium">
                {t("noPermissions")}
              </p>

              <p className="mt-1 text-sm text-muted-foreground">
                {t("noPermissionsDescription")}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {role.permissions.map((permission) => (
                <div
                  key={permission.id}
                  className="rounded-xl border p-4 transition-colors hover:bg-muted/30"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0 space-y-1">
                      <p className="break-all text-sm font-semibold">
                        {permission.name}
                      </p>

                      <p className="text-sm text-muted-foreground">
                        {permission.description}
                      </p>
                    </div>

                    <Badge variant="outline" className="shrink-0 gap-1">
                      <CheckCircle2 className="size-3" />
                      {t("assigned")}
                    </Badge>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-2 border-t pt-3 text-xs sm:grid-cols-3">
                    <div className="flex justify-between gap-2 sm:block">
                      <span className="text-muted-foreground">
                        {t("permissionId")}
                      </span>
                      <p className="mt-1 font-medium">
                        {permission.id}
                      </p>
                    </div>

                    <div className="flex justify-between gap-2 sm:block">
                      <span className="text-muted-foreground">
                        {t("pivotRoleId")}
                      </span>
                      <p className="mt-1 font-medium">
                        {permission.pivot.role_id}
                      </p>
                    </div>

                    <div className="flex justify-between gap-2 sm:block">
                      <span className="text-muted-foreground">
                        {t("pivotPermissionId")}
                      </span>
                      <p className="mt-1 font-medium">
                        {permission.pivot.permission_id}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-4 border-t pt-3 text-xs text-muted-foreground">
                    <span>
                      {t("created")}: {formatDate(permission.created_at)}
                    </span>

                    <span>
                      {t("updated")}: {formatDate(permission.updated_at)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Timestamps */}
      <Card>
        <CardHeader>
          <CardTitle>{t("recordInformation")}</CardTitle>

          <CardDescription>
            {t("recordDescription")}
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex items-start gap-3 rounded-xl border p-4">
              <CalendarDays className="mt-1 size-5 text-muted-foreground" />

              <div className="min-w-0">
                <p className="text-sm text-muted-foreground">
                  {t("createdAt")}
                </p>

                <p className="mt-1 break-words text-sm font-medium">
                  {formatDate(role.created_at)}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl border p-4">
              <CalendarClock className="mt-1 size-5 text-muted-foreground" />

              <div className="min-w-0">
                <p className="text-sm text-muted-foreground">
                  {t("updatedAt")}
                </p>

                <p className="mt-1 break-words text-sm font-medium">
                  {formatDate(role.updated_at)}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

    </main>
  );
}
