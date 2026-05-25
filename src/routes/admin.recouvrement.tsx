import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatXOF } from "@/lib/format";
import { PhoneCall, MessageSquare, Mail, Bot, AlertTriangle } from "lucide-react";

export const Route = createFileRoute("/admin/recouvrement")({
  head: () => ({ meta: [{ title: "Recover Bot — PCP" }] }),
  component: Recouvrement,
});

const retards = [
  { client: "Patricia ZINSOU", id: "DOS-2025-0089", jours: 18, mont: 137600, dernier: "WhatsApp envoyé il y a 2h", phase: "Phase 2 — WhatsApp" },
  { client: "André HOUNNOU", id: "DOS-2025-0061", jours: 12, mont: 215000, dernier: "SMS envoyé hier", phase: "Phase 1 — SMS" },
  { client: "Léa SAGBOHAN", id: "DOS-2025-0044", jours: 32, mont: 184200, dernier: "Appel agent prévu 16h", phase: "Phase 3 — Appel" },
  { client: "Mathieu DOSSA", id: "DOS-2025-0027", jours: 47, mont: 198500, dernier: "Coupe-moteur activé", phase: "Phase 4 — Coupe-moteur" },
];

const phasesConfig = [
  { i: 1, label: "SMS automatique", delay: "J+3", color: "accent" },
  { i: 2, label: "WhatsApp", delay: "J+7", color: "warning" },
  { i: 3, label: "Appel agent", delay: "J+15", color: "gold" },
  { i: 4, label: "Coupe-moteur", delay: "J+30", color: "destructive" },
];

function Recouvrement() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-3">
          Recover Bot <span className="text-xs px-2 py-1 rounded-full bg-accent/15 text-accent">IA · automatique</span>
        </h1>
        <p className="text-sm text-muted-foreground mt-1">Séquencement automatique des relances en cas de retard de paiement</p>
      </div>

      <div className="grid md:grid-cols-4 gap-3">
        {phasesConfig.map(p => (
          <Card key={p.i} className="border-0 shadow-soft">
            <CardContent className="p-5">
              <div className={`h-8 w-8 rounded-lg bg-${p.color}/15 text-${p.color} grid place-items-center font-bold`}>{p.i}</div>
              <div className="mt-3 font-semibold">{p.label}</div>
              <div className="text-xs text-muted-foreground">Déclenchement {p.delay}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-0 shadow-soft">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold flex items-center gap-2"><AlertTriangle className="h-4 w-4 text-warning" /> Dossiers en retard ({retards.length})</h3>
            <Button variant="outline" size="sm"><Bot className="h-4 w-4 mr-1.5" /> Relancer le bot</Button>
          </div>
          <div className="space-y-3">
            {retards.map(r => (
              <div key={r.id} className="p-4 rounded-xl border border-border bg-card flex flex-wrap items-center gap-4">
                <div className="min-w-[200px]">
                  <div className="font-medium">{r.client}</div>
                  <div className="text-xs text-muted-foreground font-mono">{r.id}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-destructive tabular-nums">J+{r.jours}</div>
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground">retard</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Montant dû</div>
                  <div className="font-semibold">{formatXOF(r.mont)}</div>
                </div>
                <div className="flex-1 min-w-[200px]">
                  <div className="text-xs text-muted-foreground">{r.phase}</div>
                  <div className="text-sm">{r.dernier}</div>
                </div>
                <div className="flex gap-1.5">
                  <Button size="icon" variant="outline" title="SMS"><MessageSquare className="h-4 w-4" /></Button>
                  <Button size="icon" variant="outline" title="Appel"><PhoneCall className="h-4 w-4" /></Button>
                  <Button size="icon" variant="outline" title="Email"><Mail className="h-4 w-4" /></Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
