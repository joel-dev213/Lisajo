import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";
import { useNavigation } from "@/context/NavigationContext";
import DashboardView from "@/features/dashboard/DashboardView";
import MessageLogView from "@/features/messages/MessageLogView";
import MessageModal from "@/features/messages/MessageModal";
import PaymentsView from "@/features/payments/PaymentsView";
import StatusView from "@/features/status/StatusView";
import TenantsView from "@/features/tenants/TenantsView";

// Maps a navigation id to the view that renders it.
const VIEWS = {
  dash: DashboardView,
  status: StatusView,
  pay: PaymentsView,
  ten: TenantsView,
  log: MessageLogView,
};

export default function AppShell() {
  const { tab } = useNavigation();
  const ActiveView = VIEWS[tab] ?? DashboardView;

  return (
    <div className="app">
      <Sidebar />
      <main className="main">
        <Topbar />
        <ActiveView />
        <MessageModal />
      </main>
    </div>
  );
}
