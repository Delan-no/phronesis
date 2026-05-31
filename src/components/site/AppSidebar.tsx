import { Link, useRouterState } from "@tanstack/react-router";
import { Car } from "lucide-react";
import type { ReactNode } from "react";
import { SimpleThemeToggle } from "@/components/site/SimpleThemeToggle";

export type NavItem = { to: string; label: string; icon: ReactNode; badge?: string | number };

export function AppSidebar({ title, items }: { title: string; items: NavItem[] }) {
  const { location } = useRouterState();
  return (
    <aside className="hidden lg:flex fixed inset-y-0 left-0 w-64 shrink-0 flex-col bg-sidebar text-sidebar-foreground border-r border-sidebar-border overflow-y-auto">
      <div className="px-5 py-5 border-b border-sidebar-border">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-lg bg-accent grid place-items-center text-accent-foreground">
            <Car className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <div className="text-white font-display font-bold">PCP</div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-white/50">{title}</div>
          </div>
        </Link>
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {items.map((it) => {
          const active = location.pathname === it.to || (it.to !== "/" && location.pathname.startsWith(it.to));
          return (
            <Link
              key={it.to}
              to={it.to}
              className={
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors " +
                (active
                  ? "bg-sidebar-accent text-white"
                  : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-white")
              }
            >
              <span className="text-accent">{it.icon}</span>
              <span className="flex-1">{it.label}</span>
              {it.badge !== undefined && (
                <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-accent/20 text-accent">{it.badge}</span>
              )}
            </Link>
          );
        })}
       </nav>
       <div className="p-3 text-center">
         <SimpleThemeToggle className="mx-auto mb-2" />
       </div>
       <div className="p-3 border-t border-sidebar-border text-xs text-white/50">
         v1.0 · MVP Sprint 1
       </div>
    </aside>
  );
}
