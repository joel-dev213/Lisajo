// Message templates. Each builder returns the SMS / WhatsApp body as a string.
import { kes, monthLabel } from "./format";
import { arrears, houseRent, monthlyDue, trashBill, waterBill } from "./ledger";

/** Thank-you receipt sent after a payment is recorded. */
export const receiptMessage = (tenant, payment, standardRent) => `RECEIPT ${payment.no}
Date: ${payment.date}
Tenant: ${tenant.name}
Unit: ${tenant.unit} (${tenant.type})
For: ${monthLabel(payment.m)}
Amount paid: ${kes(payment.a)}
House rent: ${kes(houseRent(tenant, standardRent))}
Water: ${kes(waterBill(tenant))}
Trash collection: ${kes(trashBill(tenant))}
Total monthly bill: ${kes(monthlyDue(tenant, standardRent))}
Balance after payment: ${kes(arrears(tenant, payment.m, standardRent))}

Dear ${tenant.name}, thank you for paying your rent and for being our valued customer. We truly appreciate you. – Management`;

/** Overdue rent reminder. */
export const warningMessage = (tenant, month, standardRent) => `REMINDER – RENT OVERDUE
Dear ${tenant.name}, your bill for ${monthLabel(month)} (Unit ${tenant.unit}) was due on the 10th. Outstanding: ${kes(arrears(tenant, month, standardRent))}. Please pay immediately to avoid further action. – Management`;
