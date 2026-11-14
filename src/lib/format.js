// Formatting helpers – presentation-only, no business rules.
import { MONTH_LABELS } from "./constants";

/** Format a number as Kenyan Shillings, e.g. 15000 -> "KES 15,000". */
export const kes = (value) => `KES ${Number(value).toLocaleString("en-KE")}`;

/** Format a compact amount for charts, e.g. 15000 -> "15k". */
export const shortKes = (value) => `${Math.round(value / 1000)}k`;

/** Full label for a billing month, e.g. "2026-11" -> "November 2026". */
export const monthLabel = (month) => MONTH_LABELS[month] ?? month;

/** Short month name used under the chart, e.g. "November 2026" -> "November". */
export const shortMonth = (month) => monthLabel(month).split(" ")[0];

/** Local date + time string for the message log. */
export const formatDateTime = (date = new Date()) => new Date(date).toLocaleString();

/** Today's date as an ISO `YYYY-MM-DD` string. */
export const todayISO = () => new Date().toISOString().slice(0, 10);
