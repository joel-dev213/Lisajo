import { useState } from "react";
import { Button, Card, Input, Select } from "@/components/ui";
import { useLedger } from "@/context/LedgerContext";
import { UNIT_TYPES } from "@/lib/constants";

const emptyDraft = (standardRent) => ({
  name: "",
  unit: "",
  type: UNIT_TYPES[0],
  phone: "",
  rent: String(standardRent[UNIT_TYPES[0]] ?? ""),
  water: "",
  trash: "",
});

export default function AddTenantForm() {
  const { addTenant, standardRent } = useLedger();
  const [draft, setDraft] = useState(() => emptyDraft(standardRent));

  const update = (patch) => setDraft((current) => ({ ...current, ...patch }));

  // Picking a unit type pre-fills the standard rent; it can still be overridden.
  const handleTypeChange = (type) =>
    update({ type, rent: String(standardRent[type] ?? "") });

  const handleSubmit = () => {
    if (addTenant(draft)) setDraft(emptyDraft(standardRent));
  };

  return (
    <Card title="Add tenant" style={{ marginBottom: 12 }}>
      <div className="row">
        <Input
          placeholder="Full name"
          value={draft.name}
          onChange={(e) => update({ name: e.target.value })}
        />
        <Input
          placeholder="House no."
          value={draft.unit}
          onChange={(e) => update({ unit: e.target.value })}
          style={{ width: 110 }}
        />
        <Select value={draft.type} onChange={(e) => handleTypeChange(e.target.value)}>
          {UNIT_TYPES.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </Select>
        <Input
          placeholder="Phone +254…"
          value={draft.phone}
          onChange={(e) => update({ phone: e.target.value })}
        />
      </div>

      <div className="row">
        <label className="field">
          House rent (KES)
          <Input
            type="number"
            min="0"
            value={draft.rent}
            onChange={(e) => update({ rent: e.target.value })}
          />
        </label>
        <label className="field">
          Water bill (KES)
          <Input
            type="number"
            min="0"
            placeholder="0"
            value={draft.water}
            onChange={(e) => update({ water: e.target.value })}
          />
        </label>
        <label className="field">
          Trash collection (KES)
          <Input
            type="number"
            min="0"
            placeholder="0"
            value={draft.trash}
            onChange={(e) => update({ trash: e.target.value })}
          />
        </label>
        <Button variant="primary" onClick={handleSubmit}>
          Add
        </Button>
      </div>
    </Card>
  );
}
