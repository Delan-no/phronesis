import { createFileRoute, Link } from "@tanstack/react-router";
import { PublicHeader } from "@/components/site/PublicHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { formatXOF } from "@/lib/format";
import {
  Calendar, FileText, MessageSquare, Smartphone, Download, CheckCircle2, Clock,
} from "lucide-react";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Mon espace — PCP" }] }),
  component: Dashboard,
});

const echeances = [
  { date: "05/02/2025", montant: 270500, statut: "À venir" },
  { date: "05/01/2025", montant: 270500, statut: "Payé" },
  { date: "05/12/2024", montant: 270500, statut: "Payé" },
  { date: "05/11/2024", montant: 270500, statut: "Payé" },
];

function Dashboard() {
  const paye = 1082000;
  const total = 12984000;
  const pct = (paye / total) * 100;

  return (
    <div className="min-h-screen bg-secondary flex flex-col">
      <PublicHeader />

      <main className="flex-1 mx-auto max-w-7xl w-full px-6 py-10">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <div>
            <div className="text-xs uppercase tracking-widest text-accent font-semibold">Espace client</div>
            <h1 className="text-3xl md:text-4xl font-bold mt-1">Bonjour, Jean-Pierre 👋</h1>
            <p className="text-sm text-muted-foreground mt-1">Dossier DOS-2025-0142 · Toyota Corolla AB 1234 CD</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline"><Download className="h-4 w-4 mr-1.5" /> Mes documents</Button>
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Smartphone className="h-4 w-4 mr-1.5" /> Payer maintenant
            </Button>
          </div>
        </div>

        <div className="mt-8 grid lg:grid-cols-3 gap-5">
          <Card className="lg:col-span-2 border-0 shadow-soft bg-gradient-to-br from-primary to-[oklch(0.18_0.06_258)] text-white overflow-hidden relative">
            <CardContent className="p-7 relative">
              <div className="flex justify-between items-start">
                <div>
                  <div className="text-xs uppercase tracking-widest text-gold">Mon contrat</div>
                  <div className="text-2xl font-bold mt-1">Toyota Corolla 2021</div>
                  <div className="text-sm text-white/65">Contrat n° CTR-2025-0142 · Actif depuis le 12/11/2024</div>
                </div>
                <span className="px-3 py-1 rounded-full bg-success/20 text-success text-xs flex items-center gap-1.5">
                  <CheckCircle2 className="h-3 w-3" /> À jour
                </span>
              </div>
              <div className="mt-8">
                <div className="flex justify-between text-sm">
                  <span className="text-white/60">Remboursé</span>
                  <span className="font-semibold">{formatXOF(paye)} / {formatXOF(total)}</span>
                </div>
                <Progress value={pct} className="mt-2 bg-white/15" />
                <div className="mt-2 text-xs text-white/60">{pct.toFixed(1)} % du total · 44 mensualités restantes</div>
              </div>
              <div className="mt-6 grid grid-cols-3 gap-4 pt-5 border-t border-white/10">
                <Stat label="Mensualité" v={formatXOF(270500)} />
                <Stat label="Durée totale" v="48 mois" />
                <Stat label="Taux (TEG)" v="22 % / an" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-soft">
            <CardContent className="p-6">
              <div className="text-xs uppercase tracking-widest text-accent font-semibold">Prochaine échéance</div>
              <div className="mt-1 text-3xl font-bold">{formatXOF(270500)}</div>
              <div className="text-sm text-muted-foreground">à payer avant le 05/02/2025</div>
              <div className="mt-4 flex items-center gap-2 text-xs">
                <Clock className="h-3.5 w-3.5 text-warning" />
                <span className="text-warning">Dans 11 jours</span>
              </div>
              <Button className="mt-5 w-full bg-accent text-accent-foreground hover:bg-accent/90">
                <Smartphone className="h-4 w-4 mr-1.5" /> Payer via MTN MoMo
              </Button>
              <Button variant="outline" className="mt-2 w-full">Moov Africa Money</Button>
            </CardContent>
          </Card>
        </div>

        <div className="mt-6 grid lg:grid-cols-3 gap-5">
          <Card className="lg:col-span-2 border-0 shadow-soft">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold flex items-center gap-2"><Calendar className="h-4 w-4 text-accent" /> Historique des paiements</h3>
                <Button variant="ghost" size="sm">Voir tout</Button>
              </div>
              <table className="mt-4 w-full text-sm">
                <thead>
                  <tr className="text-xs uppercase tracking-widest text-muted-foreground border-b border-border">
                    <th className="text-left py-2 font-medium">Échéance</th>
                    <th className="text-left py-2 font-medium">Montant</th>
                    <th className="text-left py-2 font-medium">Statut</th>
                    <th className="text-right py-2 font-medium">Reçu</th>
                  </tr>
                </thead>
                <tbody>
                  {echeances.map(e => (
                    <tr key={e.date} className="border-b border-border last:border-0">
                      <td className="py-3">{e.date}</td>
                      <td className="py-3 font-medium">{formatXOF(e.montant)}</td>
                      <td className="py-3">
                        <span className={
                          "text-xs px-2 py-1 rounded-full " +
                          (e.statut === "Payé" ? "bg-success/15 text-success" : "bg-warning/15 text-warning")
                        }>{e.statut}</span>
                      </td>
                      <td className="py-3 text-right">
                        {e.statut === "Payé" && (
                          <button className="text-accent text-xs hover:underline">Télécharger</button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-soft">
            <CardContent className="p-6">
              <h3 className="font-semibold flex items-center gap-2"><MessageSquare className="h-4 w-4 text-accent" /> Messages</h3>
              <div className="mt-4 space-y-3">
                <Msg from="PCP — Service client" date="14/01" body="Bonjour, votre dossier est à jour. Excellent paiement !" />
                <Msg from="PCP — Recouvrement" date="03/12" body="Confirmation de paiement reçue. Merci." />
              </div>
              <Button variant="outline" className="mt-4 w-full">Nouveau message</Button>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-6 border-0 shadow-soft">
          <CardContent className="p-6">
            <h3 className="font-semibold flex items-center gap-2"><FileText className="h-4 w-4 text-accent" /> Mes documents</h3>
            <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {["Contrat de location-vente","Tableau d'amortissement","Attestation d'assurance","Carte grise"].map(d => (
                <Link to="/dashboard" key={d} className="p-4 rounded-xl border border-border hover:border-accent transition flex items-center gap-3">
                  <FileText className="h-5 w-5 text-accent" />
                  <span className="text-sm font-medium flex-1">{d}</span>
                  <Download className="h-4 w-4 text-muted-foreground" />
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

function Stat({ label, v }: { label: string; v: string }) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-widest text-white/55">{label}</div>
      <div className="font-semibold mt-0.5">{v}</div>
    </div>
  );
}
function Msg({ from, date, body }: { from: string; date: string; body: string }) {
  return (
    <div className="p-3 rounded-lg bg-secondary/60">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium">{from}</span>
        <span className="text-muted-foreground">{date}</span>
      </div>
      <p className="text-sm mt-1">{body}</p>
    </div>
  );
}
