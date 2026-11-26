"use client";

import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import type { Organization } from "@/features/organization/types/organization";
import { useDeleteOrganization } from "@/features/organization/hooks/useOrganizations";

interface DeleteOrganizationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  organization: Organization | null;
  onDeleted?: () => void;
}

export default function DeleteOrganizationDialog({
  open,
  onOpenChange,
  organization,
  onDeleted,
}: DeleteOrganizationDialogProps) {
  const t = useTranslations("Establishments.deleteDialog");
  const { mutate: deleteOrganization, isPending } = useDeleteOrganization();

  const handleDelete = () => {
    if (!organization) return;

    deleteOrganization(organization.id, {
      onSuccess: () => {
        onOpenChange(false);
        onDeleted?.();
      },
    });
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!isPending) onOpenChange(next);
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("title")}</DialogTitle>
          <DialogDescription>
            {t("description", {
              name:
                organization?.organization?.name ??
                organization?.admin_name ??
                "",
            })}
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            disabled={isPending}
            onClick={() => onOpenChange(false)}
          >
            {t("cancel")}
          </Button>
          <Button
            type="button"
            variant="destructive"
            disabled={isPending || !organization}
            onClick={handleDelete}
          >
            {isPending ? t("deleting") : t("confirm")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
