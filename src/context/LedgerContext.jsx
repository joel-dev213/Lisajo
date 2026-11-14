// Owns tenant + payment data and every derived total the UI needs.
import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { seedTenants } from "@/data/seed";
import { MONTHS, RENT } from "@/lib/constants";
import { todayISO } from "@/lib/format";
import { arrears, monthlyDue, paidIn } from "@/lib/ledger";

const LedgerContext = createContext(null);

const toAmount = (value) => Number(value) || 0;

/** Coerce the editable bill fields (rent / water / trash) to numbers. */
const withBills = (tenant) => ({
  ...tenant,
  rent: toAmount(tenant.rent),
  water: toAmount(tenant.water),
  trash: toAmount(tenant.trash),
});

export function LedgerProvider({ children }) {
  const [tenants, setTenants] = useState(seedTenants);
  const [month, setMonth] = useState(MONTHS[MONTHS.length - 1]);
  const [standardRent, setStandardRent] = useState(RENT);

  /** Change the default rent for a unit type. Returns false for invalid input. */
  const updateStandardRent = useCallback((type, amount) => {
    const trimmed = String(amount ?? "").trim();
    const value = Number(trimmed);
    if (!(type in RENT) || trimmed === "" || !Number.isFinite(value) || value < 0) {
      return false;
    }
    setStandardRent((current) => ({ ...current, [type]: value }));
    return true;
  }, []);

  /** Per-tenant figures plus the month totals, recomputed when data/month change. */
  const stats = useMemo(() => {
    const rows = tenants.map((tenant) => ({
      t: tenant,
      due: monthlyDue(tenant, standardRent),
      paid: paidIn(tenant, month),
      arr: arrears(tenant, month, standardRent),
    }));
    const expected = rows.reduce((sum, row) => sum + row.due, 0);
    const collected = rows.reduce((sum, row) => sum + row.paid, 0);

    return {
      rows,
      expected,
      collected,
      outstanding: expected - collected,
      paidRows: rows.filter((row) => row.paid >= row.due),
      unpaidRows: rows.filter((row) => row.paid < row.due),
    };
  }, [tenants, month, standardRent]);

  const collectedByMonth = useMemo(
    () => MONTHS.map((m) => tenants.reduce((sum, tenant) => sum + paidIn(tenant, m), 0)),
    [tenants]
  );
  const maxMonthlyCollected = Math.max(...collectedByMonth, 1);

  const monthPayments = useMemo(
    () =>
      tenants.flatMap((tenant) =>
        tenant.pay.filter((payment) => payment.m === month).map((payment) => ({ tenant, payment }))
      ),
    [tenants, month]
  );

  /**
   * Record a payment and return the receipt payload so the caller can show it.
   * Returns `null` when the amount is invalid.
   */
  const addPayment = useCallback(
    ({ tenantId, amount, method }) => {
      const value = Number(amount);
      if (!value) return null;

      const tenant = tenants.find((t) => t.id === Number(tenantId));
      if (!tenant) return null;

      const receiptNo = `RCT-${1000 + tenants.reduce((sum, t) => sum + t.pay.length, 0) + 1}`;
      const payment = { m: month, a: value, date: todayISO(), method, no: receiptNo };
      const updatedTenant = { ...tenant, pay: [...tenant.pay, payment] };

      setTenants((list) => list.map((t) => (t.id === tenant.id ? updatedTenant : t)));
      return { tenant: updatedTenant, payment };
    },
    [tenants, month]
  );

  const addTenant = useCallback((draft) => {
    if (!draft.name || !draft.unit) return false;
    setTenants((list) => [...list, { ...withBills(draft), id: Date.now(), pay: [] }]);
    return true;
  }, []);

  const updateTenant = useCallback((id, changes) => {
    if (!changes.name || !changes.unit) return false;
    const { name, unit, type, phone, rent, water, trash } = changes;
    const next = withBills({ name, unit, type, phone, rent, water, trash });
    setTenants((list) => list.map((t) => (t.id === id ? { ...t, ...next } : t)));
    return true;
  }, []);

  const deleteTenant = useCallback((id) => {
    setTenants((list) => list.filter((t) => t.id !== id));
  }, []);

  const value = useMemo(
    () => ({
      tenants,
      month,
      setMonth,
      standardRent,
      updateStandardRent,
      stats,
      collectedByMonth,
      maxMonthlyCollected,
      monthPayments,
      addPayment,
      addTenant,
      updateTenant,
      deleteTenant,
    }),
    [
      tenants,
      month,
      standardRent,
      updateStandardRent,
      stats,
      collectedByMonth,
      maxMonthlyCollected,
      monthPayments,
      addPayment,
      addTenant,
      updateTenant,
      deleteTenant,
    ]
  );

  return <LedgerContext.Provider value={value}>{children}</LedgerContext.Provider>;
}

export function useLedger() {
  const context = useContext(LedgerContext);
  if (!context) throw new Error("useLedger must be used inside a <LedgerProvider>");
  return context;
}
