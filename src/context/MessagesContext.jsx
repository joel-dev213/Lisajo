// Owns the outbox: the message being previewed and the log of sent messages.
import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { formatDateTime } from "@/lib/format";

const MessagesContext = createContext(null);

export function MessagesProvider({ children }) {
  const [log, setLog] = useState([]);
  const [draft, setDraft] = useState(null);

  /** Queue a message for preview (opens the message modal). */
  const openMessage = useCallback((message) => setDraft(message), []);

  const closeMessage = useCallback(() => setDraft(null), []);

  /** "Send" the previewed message: append it to the log and close the modal. */
  const sendMessage = useCallback(() => {
    if (!draft) return;
    setLog((entries) => [
      {
        time: formatDateTime(),
        to: draft.to,
        name: draft.name,
        kind: draft.kind,
        body: draft.body,
      },
      ...entries,
    ]);
    setDraft(null);
  }, [draft]);

  /** Append several already-built messages to the log (used by "send all warnings"). */
  const logMessages = useCallback((messages) => {
    setLog((entries) => [...messages, ...entries]);
  }, []);

  const value = useMemo(
    () => ({ log, draft, openMessage, closeMessage, sendMessage, logMessages }),
    [log, draft, openMessage, closeMessage, sendMessage, logMessages]
  );

  return <MessagesContext.Provider value={value}>{children}</MessagesContext.Provider>;
}

export function useMessages() {
  const context = useContext(MessagesContext);
  if (!context) throw new Error("useMessages must be used inside a <MessagesProvider>");
  return context;
}
