"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { ImageIcon, Pencil, Trash2, Video } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { dataTableFeatures } from "@/components/shared/data-table/data-table-features";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import ToneBadge from "@/components/shared/tone-badge";
import type { Slider } from "@/features/slider/types/get-all-sliders";
import MediaImage from "@/components/shared/media-image";
import { resolveMediaCandidates } from "@/features/slider/utils/resolve-media-url";
import {
  SLIDER_MEDIA_TYPES,
  SLIDER_STATUSES,
  SLIDER_VIDEO_TYPE,
} from "@/features/slider/utils/slider-options";

interface SliderColumnsProps {
  onEdit: (slider: Slider) => void;
  onDelete: (slider: Slider) => void;
}

export default function useSliderColumns({
  onEdit,
  onDelete,
}: SliderColumnsProps): ColumnDef<typeof dataTableFeatures, Slider>[] {
  const t = useTranslations("Slider.table");
  const tOptions = useTranslations("Slider.options");
  const locale = useLocale();

  const formatDate = (value: string) => {
    const date = new Date(value);

    return Number.isNaN(date.getTime())
      ? "-"
      : new Intl.DateTimeFormat(locale, {
          year: "numeric",
          month: "short",
          day: "numeric",
        }).format(date);
  };

  return [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() &&
              !table.getIsAllPageRowsSelected())
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label={t("selectAll")}
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label={t("selectRow")}
        />
      ),
    },
    {
      id: "media",
      header: t("media"),
      cell: ({ row }) =>
        row.original.media_type === SLIDER_VIDEO_TYPE || !row.original.media_url ? (
          <div className="flex h-12 w-20 items-center justify-center rounded-md border bg-muted">
            {row.original.media_type === SLIDER_VIDEO_TYPE ? (
              <Video className="h-5 w-5 text-muted-foreground" />
            ) : (
              <ImageIcon className="h-5 w-5 text-muted-foreground" />
            )}
          </div>
        ) : (
          <MediaImage
            src={resolveMediaCandidates(row.original.media_url)[0]}
            fallbackSrcs={resolveMediaCandidates(row.original.media_url).slice(1)}
            alt={row.original.title ?? ""}
            aspect=""
            fit="cover"
            className="h-12 w-20 shrink-0 rounded-md border"
            fallback={<ImageIcon className="h-5 w-5 text-muted-foreground" />}
          />
        ),
    },
    {
      accessorKey: "title",
      header: t("title"),
      cell: ({ row }) => (
        <Link
          href={`/${locale}/slider/${row.original.id}`}
          className="font-medium text-primary hover:underline"
        >
          {row.original.title || t("untitled")}
        </Link>
      ),
    },
    {
      accessorKey: "media_type",
      header: t("mediaType"),
      cell: ({ row }) => {
        const type = SLIDER_MEDIA_TYPES.find(
          (item) => item.value === row.original.media_type
        );

        return type ? (
          <ToneBadge
            tone={type.key === "image" ? "info" : type.key === "video" ? "violet" : "teal"}
          >
            {tOptions(`mediaType.${type.key}`)}
          </ToneBadge>
        ) : (
          row.original.media_type
        );
      },
    },
    {
      accessorKey: "target_audience",
      header: t("targetAudience"),
      cell: ({ row }) =>
        row.original.target_audience ? (
          <ToneBadge tone="teal">
            {tOptions(`audience.${row.original.target_audience}`)}
          </ToneBadge>
        ) : (
          "-"
        ),
    },
    {
      accessorKey: "status",
      header: t("status"),
      cell: ({ row }) => {
        const key =
          SLIDER_STATUSES[row.original.status as keyof typeof SLIDER_STATUSES];

        return (
          <ToneBadge
            dot
            tone={
              key === "approved"
                ? "success"
                : key === "rejected"
                  ? "danger"
                  : "warning"
            }
          >
            {key ? tOptions(`status.${key}`) : row.original.status}
          </ToneBadge>
        );
      },
    },
    {
      accessorKey: "is_active",
      header: t("active"),
      cell: ({ row }) =>
        row.original.is_active ? (
          <ToneBadge dot tone="success">{t("activeYes")}</ToneBadge>
        ) : (
          <ToneBadge dot tone="neutral">{t("activeNo")}</ToneBadge>
        ),
    },
    {
      accessorKey: "start_date",
      header: t("startDate"),
      cell: ({ row }) => formatDate(row.original.start_date),
    },
    {
      accessorKey: "end_date",
      header: t("endDate"),
      cell: ({ row }) => formatDate(row.original.end_date),
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => onEdit(row.original)}
            aria-label={t("edit")}
          >
            <Pencil className="h-4 w-4" />
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => onDelete(row.original)}
            aria-label={t("delete")}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];
}
