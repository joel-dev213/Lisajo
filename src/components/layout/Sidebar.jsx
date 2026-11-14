import { useLedger } from "@/context/LedgerContext";
import { useMessages } from "@/context/MessagesContext";
import { useNavigation } from "@/context/NavigationContext";
import { NAV_ITEMS } from "@/lib/constants";
import { monthLabel } from "@/lib/format";
import { collectedPercent } from "@/lib/ledger";

export default function Sidebar() {
  const { tab, goTo } = useNavigation();
  const { stats, month } = useLedger();
  const { log } = useMessages();
  const percent = collectedPercent(stats.collected, stats.expected);

  return (
    <aside className="side">
      <div className="brand">
        <span style={{ fontSize: 30 }}>🏢</span>
        <div>
          Rent Ledger
          <span className="note">Property manager</span>
        </div>
      </div>

      <nav>
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            className={tab === item.id ? "on" : ""}
            onClick={() => goTo(item.id)}
          >
            {item.icon} {item.label}
            {item.id === "log" ? ` (${log.length})` : ""}
          </button>
        ))}
      </nav>

      <div className="mini">
        <div className="note">{monthLabel(month)}</div>
        <b>{percent}% collected</b>
        <div className="prog">
          <i style={{ width: `${percent}%` }} />
        </div>
      </div>
    </aside>
  );
}
