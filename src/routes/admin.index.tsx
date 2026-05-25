import { createFileRoute, Link } from "@tanstack/react-router";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatXOF, formatNumber } from "@/lib/format";
import { dossiers, statutBadge } from "@/lib/mock-data";
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid,
  BarChart, Bar, Legend,
} from "recharts";
import {
  TrendingUp, FolderOpen, ShieldCheck, AlertTriangle, ArrowRight,
} from "lucide-react";

export const Route = createFileRoute("/admin/")({
  head: () => ({ meta: [{ title: "Dashboard — Back-Office PCP" }] }),
  component: AdminHome,
});

const moisData = [
  { mois: "Jul", demandes: 32, approuves: 21 },
  { mois: "Aoû", demandes: 41, approuves: 28 },
  { mois: "Sep", demandes: 58, approuves: 39 },
  { mois: "Oct", demandes: 72, approuves: 49 },
  { mois: "Nov", demandes: 88, approuves: 61 },
  { mois: "Déc", demandes: 104, approuves: 73 },
  { mois: "Jan", demandes: 142, approuves: 96 },
];

function AdminHome() {
  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-3xl font-bold">Vue d'ensemble</h1>
          <p className="text-sm text-muted-foreground mt-1">Pilotage du portefeuille crédit auto — Janvier 2025</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Exporter</Button>
          <Link to="/admin/dossiers"><Button className="bg-accent text-accent-foreground hover:bg-accent/90">Voir les dossiers</Button></Link>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPI label="Encours total" value={formatXOF(1284000000)} delta="+12,4 %" icon={<TrendingUp className="h-4 w-4" />} />
        <KPI label="Dossiers actifs" value={formatNumber(96)} delta="+8" icon={<FolderOpen className="h-4 w-4" />} />
        <KPI label="Taux d'approbation" value="68 %" delta="+3 pts" icon={<ShieldCheck className="h-4 w-4" />} />
        <KPI label="Impayés (>30j)" value="2,4 %" delta="-0,3 pt" tone="warning" icon={<AlertTriangle className="h-4 w-4" />} />
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        <Card className="lg:col-span-2 border-0 shadow-soft">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Demandes & approbations</h3>
              <span className="text-xs text-muted-foreground">7 derniers mois</span>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={moisData}>
                  <defs>
                    <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--color-accent)" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="var(--color-accent)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis dataKey="mois" stroke="var(--color-muted-foreground)" fontSize={12} />
                  <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                  <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
                  <Area type="monotone" dataKey="demandes" stroke="var(--color-primary)" fill="url(#g2)" strokeWidth={2} />
                  <Area type="monotone" dataKey="approuves" stroke="var(--color-accent)" fill="url(#g1)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-soft">
          <CardContent className="p-6">
            <h3 className="font-semibold">Répartition score IA</h3>
            <div className="mt-2 text-xs text-muted-foreground">Sur les 142 dossiers du mois</div>
            <div className="h-60 mt-3">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={[
                  { tranche: "300-499", n: 11 },
                  { tranche: "500-649", n: 35 },
                  { tranche: "650-749", n: 62 },
                  { tranche: "750+", n: 34 },
                ]}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis dataKey="tranche" stroke="var(--color-muted-foreground)" fontSize={11} />
                  <YAxis stroke="var(--color-muted-foreground)" fontSize={11} />
                  <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
                  <Bar dataKey="n" fill="var(--color-accent)" radius={[6,6,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-0 shadow-soft">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Derniers dossiers</h3>
            <Link to="/admin/dossiers" className="text-sm text-accent hover:underline inline-flex items-center gap-1">
              Voir tous <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs uppercase tracking-widest text-muted-foreground border-b border-border">
                <th className="text-left py-2.5 font-medium">Réf.</th>
                <th className="text-left py-2.5 font-medium">Client</th>
                <th className="text-left py-2.5 font-medium">Véhicule</th>
                <th className="text-right py-2.5 font-medium">Montant</th>
                <th className="text-right py-2.5 font-medium">Score</th>
                <th className="text-left py-2.5 font-medium pl-4">Statut</th>
              </tr>
            </thead>
            <tbody>
              {dossiers.slice(0, 5).map(d => (
                <tr key={d.id} className="border-b border-border last:border-0 hover:bg-secondary/50 transition">
                  <td className="py-3">
                    <Link to="/admin/dossiers/$id" params={{ id: d.id }} className="font-mono text-xs text-accent hover:underline">
                      {d.id}
                    </Link>
                  </td>
                  <td className="py-3 font-medium">{d.client}</td>
                  <td className="py-3 text-muted-foreground">{d.vehicule}</td>
                  <td className="py-3 text-right font-medium">{formatXOF(d.montant)}</td>
                  <td className="py-3 text-right"><ScorePill score={d.score} /></td>
                  <td className="py-3 pl-4">
                    <span className={"text-xs px-2 py-1 rounded-full " + statutBadge(d.statut)}>{d.statut}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}

function KPI({ label, value, delta, icon, tone }: { label: string; value: string; delta: string; icon: React.ReactNode; tone?: "warning" }) {
  return (
    <Card className="border-0 shadow-soft">
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase tracking-widest text-muted-foreground">{label}</span>
          <span className="h-8 w-8 rounded-lg bg-accent/10 text-accent grid place-items-center">{icon}</span>
        </div>
        <div className="mt-3 text-2xl font-bold">{value}</div>
        <div className={"mt-1 text-xs font-medium " + (tone === "warning" ? "text-warning" : "text-success")}>{delta} vs mois préc.</div>
      </CardContent>
    </Card>
  );
}

export function ScorePill({ score }: { score: number }) {
  const color =
    score >= 750 ? "bg-success/15 text-success"
    : score >= 650 ? "bg-accent/15 text-accent"
    : score >= 500 ? "bg-warning/15 text-warning"
    : "bg-destructive/15 text-destructive";
  return <span className={"inline-flex items-center justify-center min-w-12 px-2 py-1 rounded-md text-xs font-bold tabular-nums " + color}>{score}</span>;
}
