"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import type { Organization } from "@/features/organization/types/organization";
import { useReviewOrganization } from "@/features/organization/hooks/useOrganizations";
import { ORGANIZATION_STATUS_VALUES } from "@/features/organization/utils/organization-utils";

interface ReviewOrganizationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  organization: Organization;
}

const selectClass =
  "h-9 w-full rounded-md border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring";

// The parent mounts this dialog only while it is open, so state starts fresh.
export default function ReviewOrganizationDialog({
  open,
  onOpenChange,
  organization,
}: ReviewOrganizationDialogProps) {
  const t = useTranslations("Establishments");
  const [status, setStatus] = useState("");
  const [reason, setReason] = useState("");

  const { mutate: review, isPending } = useReviewOrganization(organization.id);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "") return;

    review(
      { status: Number(status), reject_reason: reason.trim() || null },
      { onSuccess: () => onOpenChange(false) }
    );
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!isPending) onOpenChange(next);
      }}
    >
      <DialogContent className="sm:max-w-[500px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{t("reviewDialog.title")}</DialogTitle>
            <DialogDescription>
              {t("reviewDialog.description", {
                name:
                  organization.organization?.name ?? organization.admin_name,
              })}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-5 py-6">
            <div className="space-y-2">
              <Label htmlFor="review-status">{t("reviewDialog.status")}</Label>
              <select
                id="review-status"
                className={selectClass}
                required
                value={status}
                disabled={isPending}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="">{t("reviewDialog.selectStatus")}</option>
                {ORGANIZATION_STATUS_VALUES.map((value) => (
                  <option key={value} value={value}>
                    {t("statusValue", { value })}
                  </option>
                ))}
              </select>
              <p className="text-xs text-muted-foreground">
                {t("reviewDialog.statusHint")}
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="review-reason">{t("reviewDialog.reason")}</Label>
              <Textarea
                id="review-reason"
                value={reason}
                disabled={isPending}
                onChange={(e) => setReason(e.target.value)}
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
              {t("reviewDialog.cancel")}
            </Button>
            <Button type="submit" disabled={isPending || status === ""}>
              {isPending ? t("reviewDialog.saving") : t("reviewDialog.submit")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
