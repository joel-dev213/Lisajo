// Pure ledger calculations. No React, no side effects – easy to reason about
// and to unit test in isolation.
import { MONTHS, RENT } from "./constants";

/**
 * House rent for a tenant – their own amount, or the standard for their unit type.
 * Pass the live standard-rent table from `useLedger` so edits are reflected.
 */
export const houseRent = (tenant, standardRent = RENT) =>
  tenant.rent ?? standardRent[tenant.type] ?? 0;

/** Monthly water bill for a tenant. */
export const waterBill = (tenant) => tenant.water ?? 0;

/** Monthly trash-collection bill for a tenant. */
export const trashBill = (tenant) => tenant.trash ?? 0;

/** What the tenant owes each month: house rent + water + trash. */
export const monthlyDue = (tenant, standardRent = RENT) =>
  houseRent(tenant, standardRent) + waterBill(tenant) + trashBill(tenant);

/** Total amount a tenant has paid for a given month. */
export const paidIn = (tenant, month) =>
  tenant.pay.filter((payment) => payment.m === month).reduce((sum, payment) => sum + payment.a, 0);

/** Cumulative balance owed by a tenant up to and including `month`. */
export const arrears = (tenant, month, standardRent = RENT) =>
  MONTHS.filter((m) => m <= month).reduce(
    (sum, m) => sum + monthlyDue(tenant, standardRent) - paidIn(tenant, m),
    0
  );

/** Rent for `month` is late once the 10th has passed. */
export const isOverdue = (month) => new Date() > new Date(`${month}-10T23:59:59`);

/** Map a paid/due pair to a display label + pill tone. */
export const paymentStatus = (paid, due) => {
  if (paid >= due) return { label: "Paid", tone: "ok" };
  if (paid > 0) return { label: "Partial", tone: "warn" };
  return { label: "Unpaid", tone: "bad" };
};

/** Percentage of expected rent collected (guards against divide-by-zero). */
export const collectedPercent = (collected, expected) =>
  Math.round((collected / Math.max(expected, 1)) * 100);
