// Tracks which top-level view is active.
import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { DEFAULT_TAB } from "@/lib/constants";

const NavigationContext = createContext(null);

export function NavigationProvider({ children }) {
  const [tab, setTab] = useState(DEFAULT_TAB);
  const goTo = useCallback((next) => setTab(next), []);

  const value = useMemo(() => ({ tab, setTab, goTo }), [tab, goTo]);

  return <NavigationContext.Provider value={value}>{children}</NavigationContext.Provider>;
}

export function useNavigation() {
  const context = useContext(NavigationContext);
  if (!context) throw new Error("useNavigation must be used inside a <NavigationProvider>");
  return context;
}
