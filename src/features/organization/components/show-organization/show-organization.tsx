"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import {
  ArrowLeft,
  Barcode,
  CalendarDays,
  ClipboardCheck,
  Globe,
  Mail,
  MapPin,
  Pencil,
  Trash2,
  User,
} from "lucide-react";

import Loading from "@/app/[locale]/loading";
import Error from "@/app/[locale]/error";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import { useGetOrganization } from "@/features/organization/hooks/useOrganizations";
import useOrganizationLabels from "@/features/organization/hooks/useOrganizationLabels";
import EditOrganizationDialog from "@/features/organization/components/Dialog/edit-organization-dialog";
import ReviewOrganizationDialog from "@/features/organization/components/Dialog/review-organization-dialog";
import DeleteOrganizationDialog from "@/features/organization/components/Dialog/delete-organization-dialog";
import { formatDate } from "@/features/organization/utils/organization-utils";

export default function ShowOrganization() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations("Establishments.show");
  const { typeLabel, statusLabel } = useOrganizationLabels();

  const organizationId = Number(params.id);

  const {
    data: item,
    isPending,
    isError,
  } = useGetOrganization(organizationId);

  const [editOpen, setEditOpen] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  if (isPending && Number.isInteger(organizationId) && organizationId > 0) {
    return <Loading />;
  }

  // Also covers invalid ids, which never fetch.
  if (isError || !item) {
    return <Error message={t("Failed to load establishment information")} />;
  }

  const details = item.organization;
  const notProvided = t("Not provided");

  return (
    <main className="mx-auto w-full max-w-7xl space-y-6 p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {t("Establishment Details")}
          </h1>
          <p className="text-sm text-muted-foreground">
            {t("View complete information about this establishment")}
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <Button
            variant="outline"
            onClick={() => router.back()}
            className="w-full sm:w-fit"
          >
            <ArrowLeft className="me-2 size-4" />
            {t("Back")}
          </Button>
          <Button
            variant="outline"
            onClick={() => setEditOpen(true)}
            className="w-full sm:w-fit"
          >
            <Pencil className="me-2 size-4" />
            {t("Update")}
          </Button>
          <Button
            variant="outline"
            onClick={() => setReviewOpen(true)}
            className="w-full sm:w-fit"
          >
            <ClipboardCheck className="me-2 size-4" />
            {t("Review")}
          </Button>
          <Button
            variant="outline"
            onClick={() => setDeleteOpen(true)}
            className="w-full sm:w-fit"
          >
            <Trash2 className="me-2 size-4" />
            {t("Delete")}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="space-y-4">
            <div className="flex items-center gap-2">
              <Badge variant="outline">{typeLabel(item.type)}</Badge>
              {details && (
                <Badge variant="default">{statusLabel(details.status)}</Badge>
              )}
            </div>

            <div className="space-y-2">
              <CardTitle className="text-2xl leading-relaxed sm:text-3xl">
                {details?.name ?? item.admin_name}
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                {details?.governorate?.name ?? notProvided}
              </p>
            </div>
          </CardHeader>

          <CardContent className="space-y-5">
            <Separator />
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <InfoItem
                icon={<Barcode />}
                label={t("License Number")}
                value={details?.license_number}
                fallback={notProvided}
              />
              <InfoItem
                icon={<CalendarDays />}
                label={t("License Expiry")}
                value={formatDate(details?.license_expiry_date, locale)}
                fallback={notProvided}
              />
              <InfoItem
                icon={<Globe />}
                label={t("Governorate")}
                value={details?.governorate?.name}
                fallback={notProvided}
              />
              <InfoItem
                icon={<MapPin />}
                label={t("Coordinates")}
                value={
                  details?.latitude || details?.longitude
                    ? `${details?.latitude ?? ""}, ${details?.longitude ?? ""}`
                    : null
                }
                fallback={notProvided}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <User className="size-5 text-muted-foreground" />
              {t("Administrator")}
            </CardTitle>
          </CardHeader>

          <CardContent className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <InfoItem
              icon={<User />}
              label={t("Name")}
              value={item.admin_name}
              fallback={notProvided}
            />
            <InfoItem
              icon={<Mail />}
              label={t("Email")}
              value={item.admin_email}
              fallback={notProvided}
            />
            <InfoItem
              icon={<ClipboardCheck />}
              label={t("Account Status")}
              value={item.account_status}
              fallback={notProvided}
            />
          </CardContent>
        </Card>
      </div>

      {details?.reject_reason && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">{t("Reject Reason")}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="whitespace-pre-wrap text-sm leading-7 text-muted-foreground">
              {details.reject_reason}
            </p>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <CalendarDays className="size-5 text-muted-foreground" />
            {t("Additional Information")}
          </CardTitle>
        </CardHeader>

        <CardContent className="grid gap-5 sm:grid-cols-3">
          <InfoItem
            icon={<CalendarDays />}
            label={t("Created At")}
            value={formatDate(item.created_at, locale)}
            fallback={notProvided}
          />
          <InfoItem
            icon={<CalendarDays />}
            label={t("Last Updated")}
            value={formatDate(item.updated_at, locale)}
            fallback={notProvided}
          />
          <InfoItem
            icon={<CalendarDays />}
            label={t("Reviewed At")}
            value={formatDate(details?.reviewed_at, locale)}
            fallback={notProvided}
          />
        </CardContent>
      </Card>

      {editOpen && (
        <EditOrganizationDialog open onOpenChange={setEditOpen} organization={item} />
      )}
      {reviewOpen && (
        <ReviewOrganizationDialog open onOpenChange={setReviewOpen} organization={item} />
      )}
      <DeleteOrganizationDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        organization={item}
        onDeleted={() => router.push(`/${locale}/establishments`)}
      />
    </main>
  );
}

function InfoItem({
  icon,
  label,
  value,
  fallback,
}: {
  icon: React.ReactNode;
  label: string;
  value?: string | number | null;
  fallback: string;
}) {
  return (
    <div className="flex min-w-0 items-start gap-3">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
        {icon}
      </div>

      <div className="min-w-0 space-y-1">
        <p className="text-xs font-medium text-muted-foreground">{label}</p>
        <p className="break-words text-sm font-semibold">{value || fallback}</p>
      </div>
    </div>
  );
}
