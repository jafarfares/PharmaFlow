"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Trash2, Pencil } from "lucide-react";

import ConfirmDeleteDialog from "@/components/shared/confirm-dialog";
import { Button } from "@/components/ui/button";
import { useRouter } from "@/i18n/navigation";
import { useDeleteStaff } from "../hooks/staffDelete";

interface ActionProps {
  id: number;
  name: string;
}

export default function Action({ id, name }: ActionProps) {
  const router = useRouter();
  const t = useTranslations("Staff");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const { mutate: deleteStaff, isPending: isDeleting } = useDeleteStaff();

  return (
    <div className="flex items-center gap-2">
      <Button
        variant="ghost"
        size="icon"
        onClick={() => router.push(`/staff/${id}/edit`)}
        aria-label={t("edit", { name })}
      >
        <Pencil className="size-4" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        disabled={isDeleting}
        onClick={() => setConfirmOpen(true)}
        aria-label={t("delete", { name })}
      >
        <Trash2 className="size-4 text-destructive" />
      </Button>

      <ConfirmDeleteDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        name={name}
        isPending={isDeleting}
        onConfirm={() =>
          deleteStaff(id, { onSettled: () => setConfirmOpen(false) })
        }
      />
    </div>
  );
}
