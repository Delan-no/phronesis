import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Settings } from "lucide-react";

export const Route = createFileRoute("/admin/parametres")({
  head: () => ({ meta: [{ title: "Paramètres — PCP" }] }),
  component: () => (
    <div className="space-y-6 max-w-3xl">
      <h1 className="text-3xl font-bold flex items-center gap-3"><Settings className="h-7 w-7 text-accent" /> Paramètres système</h1>
      <Card className="border-0 shadow-soft"><CardContent className="p-6 space-y-5">
        <h3 className="font-semibold">Conditions de financement</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <div><Label className="text-xs uppercase tracking-wide text-muted-foreground">TEG annuel (%)</Label><Input defaultValue="22" /></div>
          <div><Label className="text-xs uppercase tracking-wide text-muted-foreground">Seuil scoring auto</Label><Input defaultValue="650" /></div>
          <div><Label className="text-xs uppercase tracking-wide text-muted-foreground">Montant min (FCFA)</Label><Input defaultValue="1000000" /></div>
          <div><Label className="text-xs uppercase tracking-wide text-muted-foreground">Montant max (FCFA)</Label><Input defaultValue="30000000" /></div>
        </div>
      </CardContent></Card>
      <Card className="border-0 shadow-soft"><CardContent className="p-6 space-y-4">
        <h3 className="font-semibold">Intégrations</h3>
        {[
          ["MTN Mobile Money", true],
          ["Moov Africa Money", true],
          ["Tesseract OCR", true],
          ["Open Banking BCEAO", true],
          ["Teltonika GPS", true],
        ].map(([n, on]) => (
          <div key={n as string} className="flex items-center justify-between py-2 border-b border-border last:border-0">
            <div>
              <div className="font-medium">{n}</div>
              <div className="text-xs text-muted-foreground">{on ? "Connecté" : "Désactivé"}</div>
            </div>
            <Switch defaultChecked={on as boolean} />
          </div>
        ))}
      </CardContent></Card>
    </div>
  ),
});
