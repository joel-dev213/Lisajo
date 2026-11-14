import { Card } from "@/components/ui";
import { useLedger } from "@/context/LedgerContext";
import { MONTHS } from "@/lib/constants";
import { shortKes, shortMonth } from "@/lib/format";

export default function CollectedByMonthChart() {
  const { collectedByMonth, maxMonthlyCollected } = useLedger();

  return (
    <Card title="Collected per month">
      <div className="bars">
        {collectedByMonth.map((value, index) => (
          <div
            key={MONTHS[index]}
            className="bar"
            style={{ height: `${(value / maxMonthlyCollected) * 100}%` }}
          >
            <span>{shortKes(value)}</span>
          </div>
        ))}
      </div>
      <div className="row" style={{ marginTop: 6 }}>
        {MONTHS.map((m) => (
          <div key={m} className="bl">
            {shortMonth(m)}
          </div>
        ))}
      </div>
    </Card>
  );
}
