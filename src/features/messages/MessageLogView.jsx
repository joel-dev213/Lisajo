import { Card } from "@/components/ui";
import { useMessages } from "@/context/MessagesContext";

export default function MessageLogView() {
  const { log } = useMessages();

  return (
    <Card title="Sent messages">
      {log.length === 0 && (
        <p className="note">Nothing sent yet. Record a payment or send a warning.</p>
      )}
      {log.map((entry, index) => (
        <div
          key={index}
          style={{ borderBottom: "1px solid var(--line)", padding: "8px 0" }}
        >
          <b>{entry.kind}</b> → {entry.name} ({entry.to}){" "}
          <span className="note">{entry.time}</span>
          <pre>{entry.body}</pre>
        </div>
      ))}
    </Card>
  );
}
