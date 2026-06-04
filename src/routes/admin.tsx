/* eslint-disable prettier/prettier */
import { createFileRoute, Outlet } from "@tanstack/react-router";
import { AppSidebar, NavItem } from "@/components/site/AppSidebar";
import { Topbar } from "@/components/site/Topbar";
import {
  LayoutDashboard, FolderKanban, Brain, PhoneCall, BarChart3, Settings,
} from "lucide-react";

export const Route = createFileRoute("/admin")({
  component: AdminLayout,
});

const items: NavItem[] = [
  { to: "/admin", label: "Dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
  { to: "/admin/dossiers", label: "Dossiers de crédit", icon: <FolderKanban className="h-4 w-4" />, badge: 142 },
  { to: "/admin/scoring", label: "Scoring IA", icon: <Brain className="h-4 w-4" /> },
  { to: "/admin/recouvrement", label: "Recouvrement", icon: <PhoneCall className="h-4 w-4" />, badge: 8 },
  { to: "/admin/reporting", label: "Reporting", icon: <BarChart3 className="h-4 w-4" /> },
  { to: "/admin/parametres", label: "Paramètres", icon: <Settings className="h-4 w-4" /> },
];

function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-secondary">
      <AppSidebar title="Back-Office" items={items} />
      <div className="flex-1 flex flex-col min-w-0 lg:ml-64">
        <Topbar user="Délanno KOTCHO" role="Gestionnaire crédit" />
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
