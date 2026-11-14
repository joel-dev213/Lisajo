import { Button, Modal } from "@/components/ui";
import { useMessages } from "@/context/MessagesContext";

export default function MessageModal() {
  const { draft, closeMessage, sendMessage } = useMessages();

  if (!draft) return null;

  return (
    <Modal onClose={closeMessage}>
      <h2>
        {draft.kind} → {draft.name}
      </h2>
      <div className="note">To: {draft.to} (SMS / WhatsApp)</div>
      <pre>{draft.body}</pre>
      <div className="row">
        <Button variant="primary" onClick={sendMessage}>
          Send now
        </Button>
        <Button onClick={closeMessage}>Close</Button>
      </div>
      <p className="note">
        Demo only: sending is simulated. Real SMS needs the backend + an SMS provider.
      </p>
    </Modal>
  );
}
