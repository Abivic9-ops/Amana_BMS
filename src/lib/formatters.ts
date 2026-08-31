import { format, formatDistanceToNow } from "date-fns";

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(date: number | string | Date): string {
  const d = new Date(date);
  return format(d, "dd MMM yyyy");
}

export function formatDateTime(date: number | string | Date): string {
  const d = new Date(date);
  return format(d, "dd MMM yyyy, HH:mm");
}

export function formatRelativeTime(date: number | string | Date): string {
  const d = new Date(date);
  return formatDistanceToNow(d, { addSuffix: true });
}
