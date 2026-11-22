"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, KeyRound, ShieldCheck } from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import type { Permission, Role } from "@/features/roles/types/role.type";
import useUpdateRole from "@/features/roles/hooks/useUpdateRole";
import {
  updateRoleSchema,
  type UpdateRoleFormValues,
} from "./schema/update-schema";

type UpdateRoleComponentProps = {
  role: Pick<Role, "id" | "name" | "is_admin"> & { permissions: Permission[] };
  permissions: Permission[];
};

export default function UpdateRole({
  role,
  permissions,
}: UpdateRoleComponentProps) {
  const t = useTranslations("UpdateRole");
  const router = useRouter();
  const updateMutation = useUpdateRole();
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<UpdateRoleFormValues>({
    resolver: zodResolver(updateRoleSchema),
    defaultValues: {
      name: role.name,
      is_admin: role.is_admin,
      permission_ids: role.permissions.map(({ id }) => id),
    },
  });

  useEffect(() => {
    reset({
      name: role.name,
      is_admin: role.is_admin,
      permission_ids: role.permissions.map(({ id }) => id),
    });
  }, [role.id, role.name, role.is_admin, role.permissions, reset]);

  const selectedPermissions = watch("permission_ids") ?? [];
  const isAdmin = watch("is_admin");

  const togglePermission = (permissionId: number, checked: boolean) => {
    const nextIds = checked
      ? [...selectedPermissions, permissionId]
      : selectedPermissions.filter((id) => id !== permissionId);

    setValue("permission_ids", nextIds, {
      shouldDirty: true,
      shouldValidate: true,
    });
  };

  const cancelEditing = () => {
    reset();
    updateMutation.reset();
    router.push("/roles");
  };

  const onSubmit = async (values: UpdateRoleFormValues) => {
    try {
      await updateMutation.mutateAsync({ id: role.id, data: values });
      router.push("/roles");
    } catch {
      // Keep the form open so the user can review the error and try again.
    }
  };

  return (
    <main
      className="mx-auto min-h-screen w-full max-w-4xl p-4 sm:p-6 lg:p-8"
      dir="auto"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-1 text-sm text-muted-foreground">
            {t("breadcrumb")}
          </p>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {t("pageTitle")}
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            {t("description")}
          </p>
        </div>

        <Button type="button" variant="outline" onClick={cancelEditing}>
          <ArrowLeft className="size-4" />
          {t("backToRoles")}
        </Button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <Card>
          <CardHeader>
            <CardTitle>{t("roleInformation")}</CardTitle>
            <CardDescription>{t("roleInformationDescription")}</CardDescription>
          </CardHeader>

          <CardContent className="space-y-2">
            <Label htmlFor="role-name">{t("roleName")}</Label>

            <Input
              id="role-name"
              aria-invalid={Boolean(errors.name)}
              placeholder={t("roleNamePlaceholder")}
              {...register("name")}
            />

            {errors.name && (
              <p className="text-sm text-red-500">
                {errors.name.type === "too_small"
                  ? t("roleNameRequired")
                  : t("roleNameMaxLength")}
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShieldCheck className="size-5" />
              {t("adminPermissions")}
            </CardTitle>

            <CardDescription>{t("adminDescription")}</CardDescription>
          </CardHeader>

          <CardContent className="flex items-center justify-between gap-4 rounded-lg border p-4">
            <Label htmlFor="role-admin" className="cursor-pointer">
              {t("systemAdmin")}
            </Label>

            <Switch
              id="role-admin"
              checked={isAdmin}
              onCheckedChange={(checked) =>
                setValue("is_admin", checked, {
                  shouldDirty: true,
                  shouldValidate: true,
                })
              }
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <KeyRound className="size-5" />
              {t("permissions")}
            </CardTitle>

            <CardDescription>{t("permissionsDescription")}</CardDescription>

            <p className="text-sm font-medium text-muted-foreground">
              {t("selectedPermissions", { count: selectedPermissions.length })}
            </p>
          </CardHeader>

          <CardContent>
            {permissions.length === 0 ? (
              <p className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
                {t("noPermissions")}
              </p>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {permissions.map((permission) => {
                  const checked = selectedPermissions.includes(permission.id);

                  return (
                    <Label
                      key={permission.id}
                      htmlFor={`permission-${permission.id}`}
                      className="flex cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors hover:bg-muted/50"
                    >
                      <Checkbox
                        id={`permission-${permission.id}`}
                        checked={checked}
                        onCheckedChange={(value) =>
                          togglePermission(permission.id, value === true)
                        }
                      />

                      <span className="space-y-1">
                        <span className="block font-medium">
                          {permission.name}
                        </span>

                        {permission.description && (
                          <span className="block text-sm font-normal text-muted-foreground">
                            {permission.description}
                          </span>
                        )}
                      </span>
                    </Label>
                  );
                })}
              </div>
            )}

            {errors.permission_ids && (
              <p className="mt-2 text-sm text-red-500">
                {t("invalidPermissions")}
              </p>
            )}
          </CardContent>
        </Card>

        {updateMutation.error && (
          <p
            role="alert"
            className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-red-500"
          >
            {t("updateError")}
          </p>
        )}

        <div className="flex flex-wrap justify-end gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={cancelEditing}
            disabled={updateMutation.isPending}
          >
            {t("cancel")}
          </Button>

          <Button type="submit" disabled={updateMutation.isPending}>
            {updateMutation.isPending ? t("saving") : t("saveChanges")}
          </Button>
        </div>
      </form>
    </main>
  );
}
