import { Button, Card } from "@/components/ui";
import { useLedger } from "@/context/LedgerContext";
import { useMessages } from "@/context/MessagesContext";
import { MESSAGE_KINDS } from "@/lib/constants";
import { kes } from "@/lib/format";
import { receiptMessage } from "@/lib/messages";

export default function PaymentsTable() {
  const { monthPayments, standardRent } = useLedger();
  const { openMessage } = useMessages();

  const showReceipt = (tenant, payment) =>
    openMessage({
      to: tenant.phone,
      name: tenant.name,
      kind: MESSAGE_KINDS.RECEIPT,
      body: receiptMessage(tenant, payment, standardRent),
    });

  return (
    <Card title="Payments this month">
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>Receipt</th>
              <th>Tenant</th>
              <th>Unit</th>
              <th>Amount</th>
              <th>Method</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {monthPayments.map(({ tenant, payment }) => (
              <tr key={payment.no}>
                <td>{payment.no}</td>
                <td>{tenant.name}</td>
                <td>{tenant.unit}</td>
                <td>{kes(payment.a)}</td>
                <td>{payment.method}</td>
                <td>
                  <Button size="sm" onClick={() => showReceipt(tenant, payment)}>
                    Receipt
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
