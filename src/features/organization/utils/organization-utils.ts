import axios from "axios";

export const ORGANIZATION_STATUS_VALUES = [0, 1, 2] as const;
export const ORGANIZATION_TYPES = ["pharmacy", "warehouse", "supplier"] as const;

export function getApiErrorMessage(error: unknown): string | undefined {
  if (!axios.isAxiosError(error)) return undefined;
  const data = error.response?.data as
    | { message?: string; errors?: Record<string, string[]> }
    | undefined;
  const first = data?.errors ? Object.values(data.errors)[0]?.[0] : undefined;
  return first ?? data?.message;
}

export function formatDate(value: string | null | undefined, locale: string) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}
