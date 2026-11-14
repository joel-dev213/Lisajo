// Central place for the values that describe the business domain.
// Keeping them here means views and logic never hard-code magic values.

/**
 * Initial monthly rent per unit type. The ledger keeps an editable copy in
 * context; this table seeds it and acts as the fallback for calculations.
 */
export const RENT = {
  "1 Bedroom": 15000,
  "2 Bedroom": 25000,
  Shop: 40000,
};

/** Unit types available when adding/editing a tenant. */
export const UNIT_TYPES = Object.keys(RENT);

/** The billing months the ledger currently tracks. */
export const MONTHS = ["2026-09", "2026-10", "2026-11"];

/** Human-readable labels for each billing month. */
export const MONTH_LABELS = {
  "2026-09": "September 2026",
  "2026-10": "October 2026",
  "2026-11": "November 2026",
};

/** Payment methods a tenant can use. */
export const PAYMENT_METHODS = ["M-Pesa", "Cash", "Bank"];

/** The kind of messages the manager can send. */
export const MESSAGE_KINDS = {
  RECEIPT: "Receipt + thank you",
  WARNING: "Warning",
};

/** Sidebar navigation. `title` is shown in the page header. */
export const NAV_ITEMS = [
  { id: "dash", icon: "📊", label: "Dashboard", title: "Dashboard" },
  { id: "status", icon: "✅", label: "Paid / Unpaid", title: "Paid / Unpaid" },
  { id: "pay", icon: "💳", label: "Payments", title: "Payments" },
  { id: "ten", icon: "👥", label: "Tenants", title: "Tenants" },
  { id: "log", icon: "✉️", label: "Messages", title: "Message log" },
];

export const DEFAULT_TAB = NAV_ITEMS[0].id;
