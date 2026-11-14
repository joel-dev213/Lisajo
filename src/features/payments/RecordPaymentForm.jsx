import { useState } from "react";
import { Button, Card, Input, Select } from "@/components/ui";
import { useLedger } from "@/context/LedgerContext";
import { useMessages } from "@/context/MessagesContext";
import { MESSAGE_KINDS, PAYMENT_METHODS } from "@/lib/constants";
import { monthLabel } from "@/lib/format";
import { receiptMessage } from "@/lib/messages";

const emptyDraft = (tenantId) => ({
  tenantId,
  amount: "",
  method: PAYMENT_METHODS[0],
});

export default function RecordPaymentForm() {
  const { tenants, month, standardRent, addPayment } = useLedger();
  const { openMessage } = useMessages();
  const [draft, setDraft] = useState(() => emptyDraft(tenants[0]?.id ?? ""));

  const update = (patch) => setDraft((current) => ({ ...current, ...patch }));

  const handleSubmit = () => {
    const receipt = addPayment(draft);
    if (!receipt) return;

    openMessage({
      to: receipt.tenant.phone,
      name: receipt.tenant.name,
      kind: MESSAGE_KINDS.RECEIPT,
      body: receiptMessage(receipt.tenant, receipt.payment, standardRent),
    });
    update({ amount: "" });
  };

  return (
    <Card title={`Record payment for ${monthLabel(month)}`} style={{ marginBottom: 12 }}>
      <div className="row">
        <Select value={draft.tenantId} onChange={(e) => update({ tenantId: e.target.value })}>
          {tenants.map((tenant) => (
            <option key={tenant.id} value={tenant.id}>
              {tenant.name} – {tenant.unit}
            </option>
          ))}
        </Select>
        <Input
          type="number"
          placeholder="Amount (KES)"
          value={draft.amount}
          onChange={(e) => update({ amount: e.target.value })}
        />
        <Select value={draft.method} onChange={(e) => update({ method: e.target.value })}>
          {PAYMENT_METHODS.map((method) => (
            <option key={method}>{method}</option>
          ))}
        </Select>
        <Button variant="primary" onClick={handleSubmit}>
          Save &amp; create receipt
        </Button>
      </div>
    </Card>
  );
}
