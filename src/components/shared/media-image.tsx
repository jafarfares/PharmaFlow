"use client";

import { useState } from "react";
import { ImageIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface MediaImageProps {
  src?: string | null;
  /** Extra URLs tried in order if `src` fails to load. */
  fallbackSrcs?: string[];
  alt: string;
  /** Tailwind aspect utility, e.g. "aspect-square". Reserves space so the layout never shifts. */
  aspect?: string;
  fit?: "contain" | "cover";
  /** Set for the main above-the-fold image; everything else loads lazily. */
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  fallback?: React.ReactNode;
  /** Intrinsic size hints help the browser lay out before the file arrives. */
  width?: number;
  height?: number;
}

/**
 * Image with a reserved box, a loading skeleton, a graceful fallback and lazy
 * loading. Used on the details pages so large pictures never push content
 * around or block rendering.
 */
export default function MediaImage({
  src: primarySrc,
  fallbackSrcs,
  alt,
  aspect = "aspect-[4/3]",
  fit = "contain",
  priority = false,
  className,
  imgClassName,
  fallback,
  width,
  height,
}: MediaImageProps) {
  const candidates = [primarySrc, ...(fallbackSrcs ?? [])].filter(
    (value): value is string => Boolean(value),
  );
  const candidateKey = candidates.join("|");

  // Keyed by the candidate list so switching images resets the state.
  const [state, setState] = useState<{
    key: string;
    index: number;
    status: "loading" | "loaded" | "error";
  }>({ key: candidateKey, index: 0, status: "loading" });
  const current =
    state.key === candidateKey
      ? state
      : { key: candidateKey, index: 0, status: "loading" as const };
  const src = candidates[current.index];
  const status = current.status;
  const showFallback = !src || status === "error";

  return (
    <div
      className={cn(
        "relative flex w-full items-center justify-center overflow-hidden rounded-xl bg-muted/50",
        aspect,
        className,
      )}
    >
      {showFallback ? (
        (fallback ?? (
          <ImageIcon className="size-10 text-muted-foreground" aria-hidden />
        ))
      ) : (
        <>
          {status === "loading" && (
            <div
              className="absolute inset-0 animate-pulse bg-muted"
              aria-hidden
            />
          )}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={src}
            ref={(img) => {
              // The image may finish loading before React attaches onLoad (SSR / cache).
              if (img?.complete && img.naturalWidth > 0 && status === "loading") {
                setState({ key: candidateKey, index: current.index, status: "loaded" });
              }
            }}
            src={src}
            alt={alt}
            width={width}
            height={height}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={priority ? "high" : "auto"}
            onLoad={() =>
              setState({ key: candidateKey, index: current.index, status: "loaded" })
            }
            onError={() =>
              setState(
                current.index + 1 < candidates.length
                  ? { key: candidateKey, index: current.index + 1, status: "loading" }
                  : { key: candidateKey, index: current.index, status: "error" },
              )
            }
            className={cn(
              "h-full w-full transition-opacity duration-300",
              fit === "contain" ? "object-contain p-3" : "object-cover",
              status === "loaded" ? "opacity-100" : "opacity-0",
              imgClassName,
            )}
          />
        </>
      )}
    </div>
  );
}
