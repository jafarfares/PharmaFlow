
"use client";

import { useState } from "react";
import { useForm, Controller, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale } from "next-intl";

import {
  createRoleSchema,
  type CreateRoleFormValues,
} from "@/features/roles/components/create/schema/create-role.schema";

import {
  ShieldCheck,
  Building2,
  KeyRound,
  Check,
  ArrowLeft,
  ArrowRight,
  Info,
  Plus,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

// Permission type
interface PermissionOption {
  id: number;
  name: string;
  description: string;
}

// Component props
interface CreateRoleProps {
  permissions?: PermissionOption[];
  onSubmit: (payload: CreateRoleFormValues) => void | Promise<void>;
  isPending?: boolean;
}

export default function CreateRole({
  permissions = [],
  onSubmit,
  isPending = false,
}: CreateRoleProps) {
  const locale = useLocale();
  const isArabic = locale.startsWith("ar");

  const [error, setError] = useState("");

  // Translations
  const content = {
    title: isArabic ? "إنشاء دور جديد" : "Create New Role",
    subtitle: isArabic
      ? "أنشئ دوراً جديداً وحدد الصلاحيات التي يمكنه الوصول إليها."
      : "Create a new role and define the permissions it can access.",
    basicInfo: isArabic ? "المعلومات الأساسية" : "Basic Information",
    basicDescription: isArabic
      ? "أدخل اسم الدور وحدد المؤسسة التابعة له."
      : "Enter the role name and its organization.",
    roleName: isArabic ? "اسم الدور" : "Role Name",
    roleNamePlaceholder: isArabic
      ? "مثال: مدير الصيدلية"
      : "e.g. Pharmacy Manager",
    organizationType: isArabic ? "نوع المؤسسة" : "Organization Type",
    organizationId: isArabic ? "رقم المؤسسة" : "Organization ID",
    admin: isArabic ? "صلاحيات المدير" : "Administrator Access",
    adminDescription: isArabic
      ? "حدد ما إذا كان هذا الدور يمتلك صلاحيات المدير."
      : "Determine whether this role has administrator access.",
    permissions: isArabic ? "الصلاحيات" : "Permissions",
    permissionsDescription: isArabic
      ? "اختر الصلاحيات التي تريد منحها لهذا الدور."
      : "Choose the permissions you want to assign to this role.",
    selectAll: isArabic ? "تحديد الكل" : "Select All",
    selected: isArabic ? "تم تحديد" : "Selected",
    noPermissions: isArabic
      ? "لا توجد صلاحيات متاحة حالياً."
      : "No permissions are currently available.",
    cancel: isArabic ? "إلغاء" : "Cancel",
    create: isArabic ? "إنشاء الدور" : "Create Role",
    creating: isArabic ? "جاري الإنشاء..." : "Creating...",
    pharmacy: isArabic ? "صيدلية" : "Pharmacy",
  };

  // React Hook Form
  const form = useForm<CreateRoleFormValues>({
    resolver: zodResolver(createRoleSchema),
    defaultValues: {
      organization_type: "pharmacy",
      organization_id: 0,
      name: "",
      is_admin: false,
      permission_ids: [],
    },
  });

  // Watch form values
  const permissionIds = useWatch({
    control: form.control,
    name: "permission_ids",
  });

  const isAdmin = useWatch({
    control: form.control,
    name: "is_admin",
  });

  // Check whether all permissions are selected
  const allSelected =
    permissions.length > 0 &&
    permissions.every((permission) =>
      permissionIds.includes(permission.id),
    );

  // Toggle one permission
  function togglePermission(id: number) {
    const current = form.getValues("permission_ids");

    const updated = current.includes(id)
      ? current.filter((permissionId) => permissionId !== id)
      : [...current, id];

    form.setValue("permission_ids", updated, {
      shouldDirty: true,
      shouldValidate: true,
    });
  }

  // Toggle all permissions
  function toggleAllPermissions() {
    form.setValue(
      "permission_ids",
      allSelected
        ? []
        : permissions.map((permission) => permission.id),
      {
        shouldDirty: true,
        shouldValidate: true,
      },
    );
  }

  // Submit form
  const handleSubmit = form.handleSubmit(async (values) => {
    setError("");

    try {
      await onSubmit(values);
    } catch {
      setError(
        isArabic
          ? "حدث خطأ أثناء إنشاء الدور. حاول مرة أخرى."
          : "Failed to create role. Please try again.",
      );
    }
  });

  const BackIcon = isArabic ? ArrowRight : ArrowLeft;

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className="mx-auto w-full max-w-5xl space-y-6 pb-10"
    >
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <ShieldCheck className="size-4" />
            <span>
              {isArabic ? "إدارة الأدوار" : "Role Management"}
            </span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {content.title}
          </h1>

          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            {content.subtitle}
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={() => window.history.back()}
          className="w-full gap-2 sm:w-auto"
        >
          <BackIcon className="size-4" />
          {isArabic ? "رجوع" : "Back"}
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <Card className="overflow-hidden">
          <CardHeader className="border-b bg-muted/20">
            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-primary/10 p-2.5 text-primary">
                <Building2 className="size-5" />
              </div>

              <div className="space-y-1">
                <CardTitle className="text-lg">
                  {content.basicInfo}
                </CardTitle>
                <CardDescription>
                  {content.basicDescription}
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
            {/* Role Name */}
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="role-name">{content.roleName}</Label>

              <Input
                {...form.register("name")}
                id="role-name"
                placeholder={content.roleNamePlaceholder}
                className="h-11"
                maxLength={100}
              />

              {form.formState.errors.name && (
                <p className="text-sm text-destructive">
                  {form.formState.errors.name.message}
                </p>
              )}
            </div>

            {/* Organization Type */}
            <div className="space-y-2">
              <Label htmlFor="organization-type">
                {content.organizationType}
              </Label>

              <select
                {...form.register("organization_type")}
                id="organization-type"
                className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm"
              >
                <option value="pharmacy">{content.pharmacy}</option>
              </select>

              {form.formState.errors.organization_type && (
                <p className="text-sm text-destructive">
                  {form.formState.errors.organization_type.message}
                </p>
              )}
            </div>

            {/* Organization ID */}
            <div className="space-y-2">
              <Label htmlFor="organization-id">
                {content.organizationId}
              </Label>

              <Input
                {...form.register("organization_id", {
                  valueAsNumber: true,
                })}
                id="organization-id"
                type="number"
                min="1"
                placeholder="1"
                className="h-11"
              />

              {form.formState.errors.organization_id && (
                <p className="text-sm text-destructive">
                  {form.formState.errors.organization_id.message}
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Administrator Access */}
        <Card>
          <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-amber-500/10 p-2.5 text-amber-600">
                <ShieldCheck className="size-5" />
              </div>

              <div className="space-y-1">
                <p className="font-semibold">{content.admin}</p>

                <p className="text-sm text-muted-foreground">
                  {content.adminDescription}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Label htmlFor="is-admin" className="cursor-pointer">
                {isAdmin
                  ? isArabic
                    ? "مفعّل"
                    : "Enabled"
                  : isArabic
                    ? "معطّل"
                    : "Disabled"}
              </Label>

              <Controller
                control={form.control}
                name="is_admin"
                render={({ field }) => (
                  <Switch
                    id="is-admin"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                )}
              />
            </div>
          </CardContent>
        </Card>

        {/* Permissions */}
        <Card className="overflow-hidden">
          <CardHeader className="border-b bg-muted/20">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-primary/10 p-2.5 text-primary">
                  <KeyRound className="size-5" />
                </div>

                <div className="space-y-1">
                  <CardTitle className="text-lg">
                    {content.permissions}
                  </CardTitle>

                  <CardDescription>
                    {content.permissionsDescription}
                  </CardDescription>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 sm:justify-end">
                <span className="whitespace-nowrap text-sm text-muted-foreground">
                  {content.selected}{" "}
                  <span className="font-semibold text-foreground">
                    {permissionIds.length}
                  </span>
                </span>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={toggleAllPermissions}
                  disabled={permissions.length === 0}
                  className="gap-2"
                >
                  <Check className="size-4" />
                  {content.selectAll}
                </Button>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-5 sm:p-6">
            {permissions.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed py-12 text-center">
                <KeyRound className="size-8 text-muted-foreground" />

                <p className="text-sm text-muted-foreground">
                  {content.noPermissions}
                </p>
              </div>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {permissions.map((permission) => {
                  const checked = permissionIds.includes(permission.id);

                  return (
                    <label
                      key={permission.id}
                      htmlFor={`permission-${permission.id}`}
                      className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
                        checked
                          ? "border-primary bg-primary/5"
                          : "border-border hover:bg-muted/50"
                      }`}
                    >
                      <Checkbox
                        id={`permission-${permission.id}`}
                        checked={checked}
                        onCheckedChange={() =>
                          togglePermission(permission.id)
                        }
                        className="mt-0.5"
                      />

                      <div className="min-w-0 flex-1 space-y-1">
                        <p className="break-words text-sm font-semibold">
                          {permission.name}
                        </p>

                        <p className="break-words text-xs leading-5 text-muted-foreground">
                          {permission.description}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* API Error */}
        {error && (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
          >
            <Info className="size-4 shrink-0" />
            {error}
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col-reverse gap-3 border-t pt-5 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="outline"
            onClick={() => window.history.back()}
            className="w-full sm:w-auto"
          >
            {content.cancel}
          </Button>

          <Button
            type="submit"
            disabled={isPending || form.formState.isSubmitting}
            className="w-full gap-2 sm:w-auto"
          >
            <Plus className="size-4" />

            {isPending || form.formState.isSubmitting
              ? content.creating
              : content.create}
          </Button>
        </div>
      </form>
    </div>
  );
}
