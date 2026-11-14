import { LedgerProvider } from "@/context/LedgerContext";
import { MessagesProvider } from "@/context/MessagesContext";
import { NavigationProvider } from "@/context/NavigationContext";
import AppShell from "@/app/AppShell";

// Root component: wires up the app-wide state providers around the shell.
export default function App() {
  return (
    <LedgerProvider>
      <MessagesProvider>
        <NavigationProvider>
          <AppShell />
        </NavigationProvider>
      </MessagesProvider>
    </LedgerProvider>
  );
}
