import { useState } from "react";
import { Button, Card, Input } from "@/components/ui";
import { useLedger } from "@/context/LedgerContext";
import { kes, monthLabel } from "@/lib/format";
import { isOverdue, paidIn } from "@/lib/ledger";

export default function UnitTypeBreakdown() {
  const { tenants, month, standardRent, updateStandardRent } = useLedger();
  const [editing, setEditing] = useState(null);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");

  const startEdit = (type) => {
    setEditing(type);
    setDraft(String(standardRent[type]));
    setError("");
  };

  const cancelEdit = () => {
    setEditing(null);
    setDraft("");
    setError("");
  };

  const saveEdit = (type) => {
    if (updateStandardRent(type, draft)) {
      cancelEdit();
    } else {
      setError("Enter a valid rent amount (0 or more).");
    }
  };

  const handleKeyDown = (event, type) => {
    if (event.key === "Enter") saveEdit(type);
    if (event.key === "Escape") cancelEdit();
  };

  return (
    <Card title="By unit type">
      <table>
        <thead>
          <tr>
            <th>Type</th>
            <th>Standard rent</th>
            <th>Units</th>
            <th>Collected</th>
          </tr>
        </thead>
        <tbody>
          {Object.keys(standardRent).map((type) => {
            const group = tenants.filter((tenant) => tenant.type === type);
            const collected = group.reduce((sum, tenant) => sum + paidIn(tenant, month), 0);
            return (
              <tr key={type}>
                <td>{type}</td>
                <td>
                  {editing === type ? (
                    <div className="row" style={{ margin: 0 }}>
                      <Input
                        type="number"
                        min="0"
                        value={draft}
                        autoFocus
                        aria-label={`Standard rent for ${type}`}
                        onChange={(e) => setDraft(e.target.value)}
                        onKeyDown={(e) => handleKeyDown(e, type)}
                        style={{ width: 110 }}
                      />
                      <Button size="sm" variant="primary" onClick={() => saveEdit(type)}>
                        Save
                      </Button>
                      <Button size="sm" onClick={cancelEdit}>
                        Cancel
                      </Button>
                    </div>
                  ) : (
                    <div className="row" style={{ margin: 0 }}>
                      {kes(standardRent[type])}
                      <Button
                        size="sm"
                        aria-label={`Edit standard rent for ${type}`}
                        onClick={() => startEdit(type)}
                      >
                        Edit
                      </Button>
                    </div>
                  )}
                </td>
                <td>{group.length}</td>
                <td>{kes(collected)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {error && (
        <p className="note" style={{ color: "var(--bad)" }}>
          {error}
        </p>
      )}
      <p className="note">
        The standard rent is the default for new tenants; existing tenants keep their own rent.
      </p>
      <p className="note">
        Rent is due on the 10th of every month.{" "}
        {isOverdue(month)
          ? `Deadline for ${monthLabel(month)} has passed.`
          : "Deadline not yet reached."}
      </p>
    </Card>
  );
}
