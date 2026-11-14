import { Button, Card, Pill } from "@/components/ui";
import { useLedger } from "@/context/LedgerContext";
import { useMessages } from "@/context/MessagesContext";
import { useNavigation } from "@/context/NavigationContext";
import { MESSAGE_KINDS } from "@/lib/constants";
import { formatDateTime, kes } from "@/lib/format";
import { isOverdue } from "@/lib/ledger";
import { warningMessage } from "@/lib/messages";

export default function StatusView() {
  const { stats, month, standardRent } = useLedger();
  const { openMessage, logMessages } = useMessages();
  const { goTo } = useNavigation();

  const overdue = isOverdue(month);

  const warn = (row) =>
    openMessage({
      to: row.t.phone,
      name: row.t.name,
      kind: MESSAGE_KINDS.WARNING,
      body: warningMessage(row.t, month, standardRent),
    });

  const warnAll = () => {
    const entries = stats.unpaidRows.map((row) => ({
      time: formatDateTime(),
      to: row.t.phone,
      name: row.t.name,
      kind: MESSAGE_KINDS.WARNING,
      body: warningMessage(row.t, month, standardRent),
    }));
    logMessages(entries);
    goTo("log");
  };

  return (
    <div className="two">
      <Card title={`✅ Paid (${stats.paidRows.length})`}>
        <div className="tw">
          <table>
            <tbody>
              {stats.paidRows.map((row) => (
                <tr key={row.t.id}>
                  <td>{row.t.name}</td>
                  <td>{row.t.unit}</td>
                  <td>{kes(row.paid)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card
        title={`⚠️ Unpaid (${stats.unpaidRows.length})`}
        action={
          overdue && stats.unpaidRows.length > 0 ? (
            <Button variant="primary" size="sm" onClick={warnAll}>
              Send all warnings
            </Button>
          ) : null
        }
      >
        <div className="tw">
          <table>
            <thead>
              <tr>
                <th>Tenant</th>
                <th>Unit</th>
                <th>Balance</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {stats.unpaidRows.map((row) => (
                <tr key={row.t.id}>
                  <td>{row.t.name}</td>
                  <td>{row.t.unit}</td>
                  <td>
                    <Pill tone="bad">{kes(row.arr)}</Pill>
                  </td>
                  <td>
                    {overdue && (
                      <Button size="sm" onClick={() => warn(row)}>
                        Warn
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
