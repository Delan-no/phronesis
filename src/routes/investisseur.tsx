import { createFileRoute } from "@tanstack/react-router";
import { AppSidebar, NavItem } from "@/components/site/AppSidebar";
import { Topbar } from "@/components/site/Topbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatXOF, formatNumber } from "@/lib/format";
import {
  TrendingUp, TrendingDown, Download, PieChart as PieIcon, Wallet,
  Coins, BarChart3, Briefcase,
} from "lucide-react";
import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid,
  PieChart, Pie, Cell, Legend,
} from "recharts";

export const Route = createFileRoute("/investisseur")({
  head: () => ({ meta: [{ title: "Dashboard investisseur — PCP" }] }),
  component: Investor,
});

const items: NavItem[] = [
  { to: "/investisseur", label: "Performance fonds", icon: <BarChart3 className="h-4 w-4" /> },
  { to: "/investisseur", label: "Portefeuille", icon: <Briefcase className="h-4 w-4" /> },
  { to: "/investisseur", label: "Distributions", icon: <Coins className="h-4 w-4" /> },
  { to: "/investisseur", label: "Rapports PDF", icon: <Wallet className="h-4 w-4" /> },
];

const perf = [
  { m: "Aoû", encours: 480, rdt: 11.2 },
  { m: "Sep", encours: 612, rdt: 11.8 },
  { m: "Oct", encours: 780, rdt: 12.1 },
  { m: "Nov", encours: 960, rdt: 12.4 },
  { m: "Déc", encours: 1140, rdt: 12.8 },
  { m: "Jan", encours: 1284, rdt: 13.1 },
];

const repartition = [
  { name: "Toyota", value: 38, color: "var(--color-primary)" },
  { name: "Hyundai", value: 22, color: "var(--color-accent)" },
  { name: "Kia", value: 18, color: "var(--color-gold)" },
  { name: "Suzuki", value: 12, color: "var(--color-chart-4)" },
  { name: "Autres", value: 10, color: "var(--color-muted-foreground)" },
];

function Investor() {
  return (
    <div className="flex min-h-screen bg-secondary">
      <AppSidebar title="Investisseur" items={items} />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar user="Anne FOUQUET" role="Investisseur LP" />
        <main className="flex-1 p-6 space-y-6">
          <div className="flex items-end justify-between flex-wrap gap-3">
            <div>
              <div className="text-xs uppercase tracking-widest text-accent font-semibold">Phronesis Auto Fund I</div>
              <h1 className="text-3xl font-bold mt-1">Performance du fonds</h1>
              <p className="text-sm text-muted-foreground mt-1">Données actualisées au 25/01/2025 · Réservé aux LP</p>
            </div>
            <Button variant="outline"><Download className="h-4 w-4 mr-1.5" /> Reporting PDF</Button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <KPI label="Encours sous gestion" value={formatXOF(1284000000)} delta="+12,6 %" up icon={<Wallet className="h-4 w-4" />} />
            <KPI label="Rendement annualisé" value="13,1 %" delta="+0,3 pt" up icon={<TrendingUp className="h-4 w-4" />} />
            <KPI label="Dossiers actifs" value={formatNumber(96)} delta="+8" up icon={<Briefcase className="h-4 w-4" />} />
            <KPI label="Taux d'impayés" value="2,4 %" delta="-0,3 pt" up icon={<TrendingDown className="h-4 w-4" />} />
          </div>

          <div className="grid lg:grid-cols-3 gap-5">
            <Card className="lg:col-span-2 border-0 shadow-soft">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">Évolution encours & rendement</h3>
                  <span className="text-xs text-muted-foreground">M FCFA / %</span>
                </div>
                <div className="h-72">
                  <ResponsiveContainer>
                    <LineChart data={perf}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                      <XAxis dataKey="m" stroke="var(--color-muted-foreground)" fontSize={12} />
                      <YAxis yAxisId="l" stroke="var(--color-primary)" fontSize={12} />
                      <YAxis yAxisId="r" orientation="right" stroke="var(--color-accent)" fontSize={12} />
                      <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
                      <Line yAxisId="l" type="monotone" dataKey="encours" stroke="var(--color-primary)" strokeWidth={2.5} dot={{ r: 4 }} />
                      <Line yAxisId="r" type="monotone" dataKey="rdt" stroke="var(--color-accent)" strokeWidth={2.5} dot={{ r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-soft">
              <CardContent className="p-6">
                <h3 className="font-semibold flex items-center gap-2"><PieIcon className="h-4 w-4 text-accent" /> Répartition par marque</h3>
                <div className="h-60 mt-2">
                  <ResponsiveContainer>
                    <PieChart>
                      <Pie data={repartition} dataKey="value" innerRadius={45} outerRadius={75} paddingAngle={2}>
                        {repartition.map((r, i) => <Cell key={i} fill={r.color} />)}
                      </Pie>
                      <Tooltip />
                      <Legend wrapperStyle={{ fontSize: 11 }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-2 gap-5">
            <Card className="border-0 shadow-soft">
              <CardContent className="p-6">
                <h3 className="font-semibold flex items-center gap-2"><Coins className="h-4 w-4 text-accent" /> Distributions trimestrielles</h3>
                <table className="w-full text-sm mt-4">
                  <thead>
                    <tr className="text-xs uppercase tracking-widest text-muted-foreground border-b border-border">
                      <th className="text-left py-2.5 font-medium">Trimestre</th>
                      <th className="text-right py-2.5 font-medium">Distribution</th>
                      <th className="text-right py-2.5 font-medium">Rdt période</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["T4 2024","42 800 000","3,4 %"],
                      ["T3 2024","31 200 000","3,1 %"],
                      ["T2 2024","24 600 000","2,9 %"],
                      ["T1 2024","18 400 000","2,7 %"],
                    ].map(([t,d,r]) => (
                      <tr key={t} className="border-b border-border last:border-0">
                        <td className="py-3 font-medium">{t}</td>
                        <td className="py-3 text-right tabular-nums">{d} FCFA</td>
                        <td className="py-3 text-right text-success font-semibold">{r}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-soft bg-gradient-to-br from-primary to-[oklch(0.18_0.06_258)] text-white">
              <CardContent className="p-6">
                <div className="text-xs uppercase tracking-widest text-gold">Indicateurs clés du fonds</div>
                <h3 className="text-xl font-bold mt-1">Phronesis Auto Fund I</h3>
                <div className="mt-5 space-y-3">
                  {[
                    ["Taille cible","2,5 Mds FCFA"],
                    ["Capital appelé","1,80 Mds FCFA (72 %)"],
                    ["TRI net cible","12 - 14 %"],
                    ["Durée de vie","7 ans (2024 - 2031)"],
                    ["Frais de gestion","2 % / an"],
                    ["Carried interest","20 % au-dessus du hurdle 8 %"],
                  ].map(([k,v]) => (
                    <div key={k} className="flex justify-between py-2 border-b border-white/10 last:border-0">
                      <span className="text-white/65 text-sm">{k}</span>
                      <span className="font-semibold">{v}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}

function KPI({ label, value, delta, up, icon }: { label: string; value: string; delta: string; up: boolean; icon: React.ReactNode }) {
  return (
    <Card className="border-0 shadow-soft">
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase tracking-widest text-muted-foreground">{label}</span>
          <span className="h-8 w-8 rounded-lg bg-accent/10 text-accent grid place-items-center">{icon}</span>
        </div>
        <div className="mt-3 text-2xl font-bold">{value}</div>
        <div className={"mt-1 text-xs font-medium flex items-center gap-1 " + (up ? "text-success" : "text-warning")}>
          {up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
          {delta}
        </div>
      </CardContent>
    </Card>
  );
}
