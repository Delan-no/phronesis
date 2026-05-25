import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle } from "lucide-react";

export const Route = createFileRoute("/fleet/alertes")({
  head: () => ({ meta: [{ title: "Alertes — Fleet Monitor" }] }),
  component: () => (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold flex items-center gap-3"><AlertTriangle className="h-7 w-7 text-warning" /> Alertes en cours</h1>
      <div className="space-y-3">
        {[
          { v: "AB 5577 IJ", c: "Marc AGOSSOU", t: "Retard paiement J+8 — préparer phase 2 (WhatsApp)", tone: "warning" },
          { v: "AB 7702 KL", c: "Patricia ZINSOU", t: "Coupe-moteur activé — retard J+18", tone: "destructive" },
        ].map(a => (
          <Card key={a.v} className={`border-0 shadow-soft border-l-4 border-l-${a.tone}`}>
            <CardContent className="p-5">
              <div className="flex justify-between items-start gap-4">
                <div>
                  <div className="font-mono text-xs text-muted-foreground">{a.v}</div>
                  <div className="font-semibold">{a.c}</div>
                  <div className="text-sm text-muted-foreground mt-1">{a.t}</div>
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full bg-${a.tone}/15 text-${a.tone}`}>Actif</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  ),
});
