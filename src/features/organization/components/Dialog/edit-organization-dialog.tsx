"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import type {
  Organization,
  UpdateOrganizationPayload,
} from "@/features/organization/types/organization";
import {
  useGovernorateOptions,
  useUpdateOrganization,
} from "@/features/organization/hooks/useOrganizations";

interface EditOrganizationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  organization: Organization;
}

const selectClass =
  "h-9 w-full rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring";

// The parent mounts this dialog only while it is open, so state starts from props.
export default function EditOrganizationDialog({
  open,
  onOpenChange,
  organization,
}: EditOrganizationDialogProps) {
  const t = useTranslations("Establishments.editDialog");
  const details = organization.organization;

  const initial = {
    name: details?.name ?? "",
    license: details?.license_number ?? "",
    governorateId: details?.governorate?.id?.toString() ?? "",
    expiry: details?.license_expiry_date?.slice(0, 10) ?? "",
    latitude: details?.latitude ?? "",
    longitude: details?.longitude ?? "",
  };

  const [name, setName] = useState(initial.name);
  const [license, setLicense] = useState(initial.license);
  const [governorateId, setGovernorateId] = useState(initial.governorateId);
  const [expiry, setExpiry] = useState(initial.expiry);
  const [latitude, setLatitude] = useState(initial.latitude);
  const [longitude, setLongitude] = useState(initial.longitude);

  const governorates = useGovernorateOptions();
  const { mutate: update, isPending } = useUpdateOrganization(organization.id);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Send only the fields that changed (PATCH semantics).
    const payload: UpdateOrganizationPayload = {};
    if (name.trim() !== initial.name) payload.name = name.trim();
    if (license.trim() !== initial.license) payload.license_number = license.trim();
    if (governorateId !== initial.governorateId && governorateId !== "") {
      payload.governorate_id = Number(governorateId);
    }
    if (expiry !== initial.expiry && expiry !== "") {
      payload.license_expiry_date = expiry;
    }
    if (latitude !== initial.latitude) {
      payload.latitude = latitude.trim() === "" ? null : Number(latitude);
    }
    if (longitude !== initial.longitude) {
      payload.longitude = longitude.trim() === "" ? null : Number(longitude);
    }

    if (Object.keys(payload).length === 0) {
      onOpenChange(false);
      return;
    }

    update(payload, { onSuccess: () => onOpenChange(false) });
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!isPending) onOpenChange(next);
      }}
    >
      <DialogContent className="sm:max-w-[560px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{t("title")}</DialogTitle>
            <DialogDescription>
              {t("description", { name: details?.name ?? organization.admin_name })}
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-5 py-6 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="org-name">{t("name")}</Label>
              <Input
                id="org-name"
                maxLength={255}
                value={name}
                disabled={isPending}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="org-license">{t("license")}</Label>
              <Input
                id="org-license"
                maxLength={255}
                value={license}
                disabled={isPending}
                onChange={(e) => setLicense(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="org-governorate">{t("governorate")}</Label>
              <select
                id="org-governorate"
                className={selectClass}
                value={governorateId}
                disabled={isPending || governorates.isPending}
                onChange={(e) => setGovernorateId(e.target.value)}
              >
                <option value="">{t("selectGovernorate")}</option>
                {governorates.data?.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.name}
                  </option>
                ))}
              </select>
              {governorates.isError && (
                <p className="text-xs text-destructive">{t("lookupError")}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="org-expiry">{t("expiry")}</Label>
              <Input
                id="org-expiry"
                type="date"
                value={expiry}
                disabled={isPending}
                onChange={(e) => setExpiry(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="org-latitude">{t("latitude")}</Label>
              <Input
                id="org-latitude"
                type="number"
                step="any"
                min={-90}
                max={90}
                value={latitude}
                disabled={isPending}
                onChange={(e) => setLatitude(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="org-longitude">{t("longitude")}</Label>
              <Input
                id="org-longitude"
                type="number"
                step="any"
                min={-180}
                max={180}
                value={longitude}
                disabled={isPending}
                onChange={(e) => setLongitude(e.target.value)}
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={isPending}
              onClick={() => onOpenChange(false)}
            >
              {t("cancel")}
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? t("saving") : t("save")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
