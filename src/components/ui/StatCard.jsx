// KPI tile used on the dashboard. `tone` colours the value (ok | bad | warn).
export default function StatCard({ label, value, tone }) {
  return (
    <div className="card">
      <div className="k">{label}</div>
      <div className="v" style={tone ? { color: `var(--${tone})` } : undefined}>
        {value}
      </div>
    </div>
  );
}
