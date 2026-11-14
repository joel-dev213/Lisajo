import { useState } from "react";
import { useLedger } from "@/context/LedgerContext";
import AddTenantForm from "./AddTenantForm";
import TenantLedgerTable from "./TenantLedgerTable";
import EditTenantModal from "./EditTenantModal";

export default function TenantsView() {
  const { updateTenant, deleteTenant } = useLedger();
  const [editing, setEditing] = useState(null);

  const handleSave = () => {
    if (updateTenant(editing.id, editing)) setEditing(null);
  };

  const handleDelete = () => {
    deleteTenant(editing.id);
    setEditing(null);
  };

  return (
    <>
      <AddTenantForm />
      <TenantLedgerTable onEdit={(tenant) => setEditing({ ...tenant, confirmDel: false })} />

      {editing && (
        <EditTenantModal
          tenant={editing}
          onChange={(patch) => setEditing((current) => ({ ...current, ...patch }))}
          onSave={handleSave}
          onCancel={() => setEditing(null)}
          onDelete={handleDelete}
        />
      )}
    </>
  );
}
