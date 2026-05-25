import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground/80">
      <div className="mx-auto max-w-7xl px-6 py-12 grid gap-10 md:grid-cols-4">
        <div>
          <div className="font-display text-lg font-bold text-white">Phronesis Capital Partners</div>
          <p className="mt-2 text-sm">
            Plateforme de financement automobile 100 % digitale. Cotonou, Bénin.
          </p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-white/60 mb-3">Produit</div>
          <ul className="space-y-2 text-sm">
            <li><Link to="/">Simulateur</Link></li>
            <li><Link to="/demande">Faire une demande</Link></li>
            <li><Link to="/dashboard">Espace client</Link></li>
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-white/60 mb-3">Pros</div>
          <ul className="space-y-2 text-sm">
            <li><Link to="/admin">Back-office gestionnaire</Link></li>
            <li><Link to="/fleet">Fleet Monitor</Link></li>
            <li><Link to="/investisseur">Dashboard investisseur</Link></li>
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-white/60 mb-3">Contact</div>
          <ul className="space-y-2 text-sm">
            <li>+229 01 00 00 00 00</li>
            <li>contact@phronesis-capital.com</li>
            <li>Cotonou — Akpakpa</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-5 text-xs flex items-center justify-between">
          <span>© 2025 PCP — Tous droits réservés</span>
          <span>Agréé BCEAO · Conforme RGPD</span>
        </div>
      </div>
    </footer>
  );
}
