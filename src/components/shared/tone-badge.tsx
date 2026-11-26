import { cn } from "@/lib/utils";

export type Tone =
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "violet"
  | "teal"
  | "neutral";

const TONES: Record<Tone, string> = {
  success:
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400",
  warning:
    "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-400",
  danger: "bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-400",
  info: "bg-sky-100 text-sky-700 dark:bg-sky-500/15 dark:text-sky-400",
  violet:
    "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-400",
  teal: "bg-teal-100 text-teal-700 dark:bg-teal-500/15 dark:text-teal-400",
  neutral: "bg-muted text-muted-foreground",
};

const DOTS: Record<Tone, string> = {
  success: "bg-emerald-500",
  warning: "bg-amber-500",
  danger: "bg-red-500",
  info: "bg-sky-500",
  violet: "bg-violet-500",
  teal: "bg-teal-500",
  neutral: "bg-muted-foreground/60",
};

interface ToneBadgeProps {
  tone: Tone;
  children: React.ReactNode;
  /** Show a small status dot before the label. */
  dot?: boolean;
  className?: string;
}

/**
 * Colour-coded chip for table cells. Colour carries meaning
 * (green = good / active, amber = pending, red = rejected / failed,
 * blue = reference data, violet = privileged, grey = inactive) and the text
 * label is always present, so colour is never the only signal.
 */
export default function ToneBadge({
  tone,
  children,
  dot = false,
  className,
}: ToneBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex h-5 w-fit items-center gap-1.5 rounded-full px-2 text-xs font-medium whitespace-nowrap",
        TONES[tone],
        className,
      )}
    >
      {dot && <span className={cn("size-1.5 rounded-full", DOTS[tone])} aria-hidden />}
      {children}
    </span>
  );
}
