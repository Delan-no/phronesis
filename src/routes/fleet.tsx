import { createFileRoute, Outlet } from "@tanstack/react-router";
import { AppSidebar, NavItem } from "@/components/site/AppSidebar";
import { Topbar } from "@/components/site/Topbar";
import { Map, List, Bell, BarChart3 } from "lucide-react";

export const Route = createFileRoute("/fleet")({
  component: FleetLayout,
});

const items: NavItem[] = [
  { to: "/fleet", label: "Carte temps réel", icon: <Map className="h-4 w-4" /> },
  { to: "/fleet/liste", label: "Liste véhicules", icon: <List className="h-4 w-4" />, badge: 6 },
  { to: "/fleet/alertes", label: "Alertes", icon: <Bell className="h-4 w-4" />, badge: 2 },
  { to: "/fleet/stats", label: "Statistiques", icon: <BarChart3 className="h-4 w-4" /> },
];

function FleetLayout() {
  return (
    <div className="flex min-h-screen bg-secondary">
      <AppSidebar title="Fleet Monitor" items={items} />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar user="Marc TONOU" role="Opérateur GPS" />
        <main className="flex-1 p-6"><Outlet /></main>
      </div>
    </div>
  );
}
