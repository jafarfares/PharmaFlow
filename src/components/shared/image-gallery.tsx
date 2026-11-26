"use client";

import { useState } from "react";
import { Expand } from "lucide-react";
import { useTranslations } from "next-intl";

import MediaImage from "@/components/shared/media-image";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

interface GalleryImage {
  id: number | string;
  url: string;
}

interface ImageGalleryProps {
  images: GalleryImage[];
  alt: string;
  emptyLabel: string;
  /** Overlay rendered on the main image, e.g. a status badge. */
  overlay?: React.ReactNode;
}

/**
 * Main image + thumbnails + click-to-zoom lightbox.
 * Only the main image loads eagerly; thumbnails and the lightbox are lazy, and
 * every box has a fixed aspect ratio so nothing shifts while images load.
 */
export default function ImageGallery({
  images,
  alt,
  emptyLabel,
  overlay,
}: ImageGalleryProps) {
  const t = useTranslations("Gallery");
  const [selected, setSelected] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);

  const current = images[Math.min(selected, images.length - 1)];

  return (
    <div className="space-y-3">
      <div className="group relative">
        <MediaImage
          src={current?.url}
          alt={alt}
          aspect="aspect-[4/3]"
          priority
          className="border"
          fallback={
            <span className="text-sm text-muted-foreground">{emptyLabel}</span>
          }
        />

        {current && (
          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            aria-label={t("zoom")}
            className="absolute inset-0 flex cursor-zoom-in items-end justify-start rounded-xl p-3 opacity-0 transition-opacity focus-visible:opacity-100 group-hover:opacity-100"
          >
            <span className="rounded-md bg-background/85 p-1.5 shadow">
              <Expand className="size-4" />
            </span>
          </button>
        )}

        {overlay && (
          <div className="pointer-events-none absolute end-3 top-3">{overlay}</div>
        )}
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-5">
          {images.map((image, index) => (
            <button
              key={image.id}
              type="button"
              onClick={() => setSelected(index)}
              aria-label={t("showImage", { number: index + 1 })}
              aria-current={index === selected}
              className={cn(
                "rounded-lg border-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                index === selected
                  ? "border-primary"
                  : "border-transparent opacity-70 hover:opacity-100",
              )}
            >
              <MediaImage
                src={image.url}
                alt=""
                aspect="aspect-square"
                fit="cover"
                className="rounded-md"
              />
            </button>
          ))}
        </div>
      )}

      {current && (
        <Dialog open={zoomOpen} onOpenChange={setZoomOpen}>
          <DialogContent className="sm:max-w-3xl">
            <DialogTitle className="sr-only">{alt}</DialogTitle>
            {zoomOpen && (
              <MediaImage
                src={current.url}
                alt={alt}
                aspect="aspect-[4/3]"
                priority
                className="max-h-[75vh]"
              />
            )}
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
