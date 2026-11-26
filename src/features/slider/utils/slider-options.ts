export const SLIDER_MEDIA_TYPES = [
  { value: 0, key: "image" },
  { value: 1, key: "video" },
  { value: 2, key: "gif" },
] as const;

export const SLIDER_AUDIENCES = ["pharmacies", "warehouses", "suppliers"] as const;

export const SLIDER_STATUSES = {
  0: "pending",
  1: "approved",
  2: "rejected",
} as const;

export const SLIDER_VIDEO_TYPE = 1;

/** Converts an API date string to the `YYYY-MM-DDTHH:mm` value used by datetime-local inputs. */
export function toDateTimeLocal(value: string | null | undefined): string {
  if (!value) return "";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";

  const pad = (n: number) => String(n).padStart(2, "0");

  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
    date.getDate()
  )}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
