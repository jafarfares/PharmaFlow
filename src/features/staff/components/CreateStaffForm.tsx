
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { z } from "zod";
import axios from "axios";

import {
  StaffCreateSchema,
  type StaffCreateType,
} from "@/features/staff/api/Create/types/StaffCreateSchema";

import { useCreateStaff } from "@/features/staff/hooks/useCreateStaff";

export default function CreateStaffForm() {
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations("Staff");

  const createStaff = useCreateStaff();
  const createErrorMessage = getCreateErrorMessage(createStaff.error, t("createFailed"));

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<
    z.input<typeof StaffCreateSchema>,
    unknown,
    StaffCreateType
  >({
    resolver: zodResolver(StaffCreateSchema),

    defaultValues: {
      name: "",
      email: "",
      password: "",
      phone: "",
      is_active: false,
    },
  });

  async function onSubmit(data: StaffCreateType) {
    try {
      await createStaff.mutateAsync(data);

      router.replace(`/${locale}/staff`);
    } catch {
      // Mutation stores the error in createStaff.error
    }
  }

  const fieldError = (message?: string) =>
    message ? (t.has(`validation.${message}`) ? t(`validation.${message}`) : message) : null;

  return (
    <main className="space-y-5 p-6">
      <header>
        <h1 className="text-2xl font-semibold">{t("createTitle")}</h1>
        <p className="text-sm text-muted-foreground">{t("createDescription")}</p>
      </header>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-2xl space-y-6 rounded-xl border bg-card p-6 shadow-sm"
      >
        <div className="space-y-2">
          <Label htmlFor="staff-name">{t("form.name")}</Label>
          <Input id="staff-name" {...register("name")} aria-invalid={!!errors.name} />
          {errors.name && (
            <p className="text-sm text-destructive">{fieldError(errors.name.message)}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="staff-email">{t("form.email")}</Label>
          <Input id="staff-email" type="email" {...register("email")} aria-invalid={!!errors.email} />
          {errors.email && (
            <p className="text-sm text-destructive">{fieldError(errors.email.message)}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="staff-password">{t("form.password")}</Label>
          <Input id="staff-password" type="password" {...register("password")} aria-invalid={!!errors.password} />
          {errors.password && (
            <p className="text-sm text-destructive">{fieldError(errors.password.message)}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="staff-phone">{t("form.phone")}</Label>
          <Input id="staff-phone" type="tel" {...register("phone")} />
          {errors.phone && (
            <p className="text-sm text-destructive">{fieldError(errors.phone.message)}</p>
          )}
        </div>

        <div className="flex items-center gap-3">
          <input id="staff-active" type="checkbox" className="size-4" {...register("is_active")} />
          <Label htmlFor="staff-active">{t("status.active")}</Label>
        </div>

        {createStaff.isError && (
          <p role="alert" className="text-sm text-destructive">
            {createErrorMessage}
          </p>
        )}

        <div className="flex justify-end gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.back()}
            disabled={createStaff.isPending}
          >
            {t("form.cancel")}
          </Button>
          <Button type="submit" disabled={createStaff.isPending}>
            {createStaff.isPending ? t("form.creating") : t("form.create")}
          </Button>
        </div>
      </form>
    </main>
  );
}

function getCreateErrorMessage(error: unknown, fallback: string): string {
  if (!axios.isAxiosError(error)) {
    return error instanceof Error ? error.message : fallback;
  }

  const data: unknown = error.response?.data;
  if (typeof data === "string") return data;

  if (data && typeof data === "object") {
    const body = data as {
      message?: unknown;
      detail?: unknown;
      errors?: Record<string, unknown>;
    };
    const detail = body.detail ?? body.message;
    if (typeof detail === "string") return detail;
    if (Array.isArray(detail)) {
      const messages = detail
        .map((item) => {
          if (typeof item === "string") return item;
          if (item && typeof item === "object" && "msg" in item) {
            return String(item.msg);
          }
          return "";
        })
        .filter(Boolean);
      if (messages.length) return messages.join("; ");
    }
    if (body.errors) {
      const messages = Object.entries(body.errors)
        .flatMap(([field, value]) =>
          (Array.isArray(value) ? value : [value]).map(
            (message) => `${field}: ${String(message)}`,
          ),
        );
      if (messages.length) return messages.join("; ");
    }
  }

  return error.message || fallback;
}
