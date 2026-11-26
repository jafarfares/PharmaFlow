export const ORGANIZATION_STATUS_VALUES = [0, 1, 2] as const;
export const ORGANIZATION_TYPES = ["pharmacy", "warehouse", "supplier"] as const;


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
