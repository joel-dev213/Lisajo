import { Button, Input, Modal, Select } from "@/components/ui";
import { UNIT_TYPES } from "@/lib/constants";

export default function EditTenantModal({ tenant, onChange, onSave, onCancel, onDelete }) {
  return (
    <Modal onClose={onCancel}>
      <h2>Edit tenant</h2>

      <div className="row">
        <Input
          placeholder="Full name"
          value={tenant.name}
          onChange={(e) => onChange({ name: e.target.value })}
        />
        <Input
          placeholder="House no."
          value={tenant.unit}
          onChange={(e) => onChange({ unit: e.target.value })}
          style={{ width: 110 }}
        />
      </div>

      <div className="row">
        <Select value={tenant.type} onChange={(e) => onChange({ type: e.target.value })}>
          {UNIT_TYPES.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </Select>
        <Input
          placeholder="Phone +254…"
          value={tenant.phone}
          onChange={(e) => onChange({ phone: e.target.value })}
        />
      </div>

      <div className="row">
        <label className="field">
          House rent (KES)
          <Input
            type="number"
            min="0"
            value={tenant.rent ?? ""}
            onChange={(e) => onChange({ rent: e.target.value })}
          />
        </label>
        <label className="field">
          Water bill (KES)
          <Input
            type="number"
            min="0"
            value={tenant.water ?? ""}
            onChange={(e) => onChange({ water: e.target.value })}
          />
        </label>
        <label className="field">
          Trash collection (KES)
          <Input
            type="number"
            min="0"
            value={tenant.trash ?? ""}
            onChange={(e) => onChange({ trash: e.target.value })}
          />
        </label>
      </div>

      <p className="note">
        Water and trash are added to the house rent to give the tenant's monthly bill and balance.
      </p>

      <div className="row">
        <Button variant="primary" onClick={onSave}>
          Save changes
        </Button>
        <Button onClick={onCancel}>Cancel</Button>

        {!tenant.confirmDel && (
          <Button style={{ color: "var(--bad)" }} onClick={() => onChange({ confirmDel: true })}>
            Delete tenant
          </Button>
        )}
        {tenant.confirmDel && (
          <Button style={{ background: "var(--bad)", color: "#fff" }} onClick={onDelete}>
            Confirm delete (removes payment history)
          </Button>
        )}
      </div>
    </Modal>
  );
}
