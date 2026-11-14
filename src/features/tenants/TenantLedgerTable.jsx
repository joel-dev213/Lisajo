import { Button, Card, Pill } from "@/components/ui";
import { useLedger } from "@/context/LedgerContext";
import { kes, monthLabel } from "@/lib/format";
import { houseRent, paymentStatus, trashBill, waterBill } from "@/lib/ledger";

export default function TenantLedgerTable({ onEdit }) {
  const { stats, month, standardRent } = useLedger();

  return (
    <Card title={`Ledger – ${monthLabel(month)}`}>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>Tenant</th>
              <th>House</th>
              <th>Type</th>
              <th>Rent</th>
              <th>Water</th>
              <th>Trash</th>
              <th>Total / month</th>
              <th>Paid</th>
              <th>Balance (cumulative)</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {stats.rows.map((row) => {
              const status = paymentStatus(row.paid, row.due);
              return (
                <tr key={row.t.id}>
                  <td>
                    {row.t.name}
                    <div className="note">{row.t.phone}</div>
                  </td>
                  <td>{row.t.unit}</td>
                  <td>{row.t.type}</td>
                  <td>{kes(houseRent(row.t, standardRent))}</td>
                  <td>{kes(waterBill(row.t))}</td>
                  <td>{kes(trashBill(row.t))}</td>
                  <td>{kes(row.due)}</td>
                  <td>{kes(row.paid)}</td>
                  <td>{kes(row.arr)}</td>
                  <td>
                    <Pill tone={status.tone}>{status.label}</Pill>
                  </td>
                  <td>
                    <Button size="sm" onClick={() => onEdit(row.t)}>
                      Edit / Delete
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
