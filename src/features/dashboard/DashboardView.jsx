import { StatCard } from "@/components/ui";
import { useLedger } from "@/context/LedgerContext";
import { kes } from "@/lib/format";
import CollectedByMonthChart from "./CollectedByMonthChart";
import UnitTypeBreakdown from "./UnitTypeBreakdown";

export default function DashboardView() {
  const { stats } = useLedger();

  return (
    <>
      <div className="grid">
        <StatCard label="Collected" value={kes(stats.collected)} />
        <StatCard label="Expected" value={kes(stats.expected)} />
        <StatCard label="Outstanding" value={kes(stats.outstanding)} tone="bad" />
        <StatCard
          label="Paid / Unpaid tenants"
          value={`${stats.paidRows.length} / ${stats.unpaidRows.length}`}
        />
      </div>

      <div className="two">
        <CollectedByMonthChart />
        <UnitTypeBreakdown />
      </div>
    </>
  );
}
