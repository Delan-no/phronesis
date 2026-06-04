import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Car } from "lucide-react";
import { SimpleThemeToggle } from "@/components/site/SimpleThemeToggle";

export function PublicHeader({ transparent = false }: { transparent?: boolean }) {
  return (
    <header
      className={
        "absolute top-0 left-0 right-0 z-20 " +
        (transparent ? "" : "bg-background border-b border-border relative")
      }
    >
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="h-9 w-9 rounded-lg bg-accent grid place-items-center text-accent-foreground">
            <Car className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <div className={"font-display font-bold tracking-tight " + (transparent ? "text-white" : "text-foreground")}>
              Phronesis Capital
            </div>
            <div className={"text-[10px] uppercase tracking-[0.18em] " + (transparent ? "text-white/60" : "text-muted-foreground")}>
              Partners · Bénin
            </div>
          </div>
        </Link>
        <nav className={"hidden md:flex items-center gap-7 text-sm " + (transparent ? "text-white/80" : "text-muted-foreground")}>
          <Link to="/" className="hover:text-accent">Accueil</Link>
          <a href="#produit" className="hover:text-accent">Notre offre</a>
          <a href="#process" className="hover:text-accent">Comment ça marche</a>
          <Link to="/admin" className="hover:text-accent">Espace pro</Link>
        </nav>
          <div className="flex items-center gap-2">
            <Link to="/connexion">
              <Button variant="ghost" className={transparent ? "text-white hover:bg-white/10 hover:text-white" : ""}>
                Connexion
              </Button>
            </Link>
            <Link to="/inscription">
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90">Ouvrir un compte</Button>
            </Link>
            <SimpleThemeToggle />
          </div>
      </div>
    </header>
  );
}
