import type { Order } from "@/features/order/types/order";

// OrderStatusEnum in the spec is integer 1..7 with no documented meaning.
export const ORDER_STATUS_VALUES = [1, 2, 3, 4, 5, 6, 7] as const;

/** Sum of item subtotals. Returns null when the response has no items. */
export function getOrderTotal(order: Order): number | null {
  if (!order.items) return null;
  return order.items.reduce((sum, item) => sum + Number(item.subtotal), 0);
}


export function formatOrderDate(value: string, locale: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

// The spec exposes no currency, so amounts are formatted as plain numbers.
export function formatAmount(value: number | string, locale: string) {
  const n = Number(value);
  if (Number.isNaN(n)) return String(value);
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n);
}
