import InstallButton from "@/components/layout/InstallButton";
import { useLedger } from "@/context/LedgerContext";
import { useNavigation } from "@/context/NavigationContext";
import { MONTHS, NAV_ITEMS } from "@/lib/constants";
import { monthLabel } from "@/lib/format";

export default function Topbar() {
  const { tab } = useNavigation();
  const { month, setMonth } = useLedger();
  const current = NAV_ITEMS.find((item) => item.id === tab) ?? NAV_ITEMS[0];

  return (
    <header>
      <div>
        <h1>{current.title}</h1>
        <div className="note">Rent is due on the 10th of every month</div>
      </div>
      <div className="top-actions">
        <InstallButton />
        <select value={month} onChange={(event) => setMonth(event.target.value)}>
          {MONTHS.map((m) => (
            <option key={m} value={m}>
              {monthLabel(m)}
            </option>
          ))}
        </select>
      </div>
    </header>
  );
}
