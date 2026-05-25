import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent } from "@/components/ui/card";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

export const Route = createFileRoute("/fleet/stats")({
  head: () => ({ meta: [{ title: "Statistiques — Fleet Monitor" }] }),
  component: () => (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Statistiques flotte</h1>
      <div className="grid md:grid-cols-4 gap-4">
        {[["Distance totale 30j","12 480 km"],["Trajets","684"],["Vitesse moy.","42 km/h"],["Disponibilité GPS","99,2 %"]].map(([k,v]) => (
          <Card key={k} className="border-0 shadow-soft"><CardContent className="p-5">
            <div className="text-xs uppercase tracking-widest text-muted-foreground">{k}</div>
            <div className="text-2xl font-bold mt-2">{v}</div>
          </CardContent></Card>
        ))}
      </div>
      <Card className="border-0 shadow-soft"><CardContent className="p-6">
        <h3 className="font-semibold mb-4">Distance parcourue par semaine</h3>
        <div className="h-72">
          <ResponsiveContainer>
            <BarChart data={[
              { s: "S-5", km: 2840 },{ s: "S-4", km: 3120 },{ s: "S-3", km: 2950 },
              { s: "S-2", km: 3380 },{ s: "S-1", km: 3650 },{ s: "S", km: 2540 },
            ]}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="s" stroke="var(--color-muted-foreground)" fontSize={12} />
              <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
              <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: 8 }} />
              <Bar dataKey="km" fill="var(--color-accent)" radius={[6,6,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent></Card>
    </div>
  ),
});
