import { Bell, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "@/components/site/ThemeToggle";

export function Topbar({ user, role }: { user: string; role: string }) {
  return (
    <div className="h-16 border-b border-border bg-card/50 backdrop-blur sticky top-0 z-10 flex items-center justify-between px-6">
      <div className="relative max-w-md w-full">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Rechercher un dossier, un client, un véhicule…" className="pl-9 bg-background" />
      </div>
      <div className="flex items-center gap-4">
        <button className="relative h-9 w-9 grid place-items-center rounded-lg hover:bg-muted">
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-destructive" />
        </button>
        <ThemeToggle className="hidden lg:flex" />
        <div className="flex items-center gap-3 pl-4 border-l border-border">
          <div className="text-right hidden sm:block">
            <div className="text-sm font-medium">{user}</div>
            <div className="text-xs text-muted-foreground">{role}</div>
          </div>
          <div className="h-9 w-9 rounded-full bg-gradient-to-br from-accent to-primary grid place-items-center text-white text-sm font-bold">
            {user.split(" ").map((p) => p[0]).join("").slice(0, 2)}
          </div>
        </div>
      </div>
    </div>
  );
}
