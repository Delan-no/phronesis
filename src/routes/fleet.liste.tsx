import { createFileRoute, Link } from "@tanstack/react-router";
import { Card, CardContent } from "@/components/ui/card";
import { vehicules } from "@/lib/mock-data";

export const Route = createFileRoute("/fleet/liste")({
  head: () => ({ meta: [{ title: "Liste véhicules — Fleet Monitor" }] }),
  component: () => (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Liste des véhicules</h1>
      <Card className="border-0 shadow-soft"><CardContent className="p-6">
        <table className="w-full text-sm">
          <thead><tr className="text-xs uppercase tracking-widest text-muted-foreground border-b border-border">
            <th className="text-left py-2.5 font-medium">Immat.</th>
            <th className="text-left py-2.5 font-medium">Modèle</th>
            <th className="text-left py-2.5 font-medium">Conducteur</th>
            <th className="text-left py-2.5 font-medium">Position</th>
            <th className="text-right py-2.5 font-medium">Vitesse</th>
            <th className="text-center py-2.5 font-medium">Statut</th>
          </tr></thead>
          <tbody>
            {vehicules.map(v => (
              <tr key={v.id} className="border-b border-border last:border-0 hover:bg-secondary/50">
                <td className="py-3"><Link to="/fleet/$id" params={{ id: v.id }} className="font-mono text-xs text-accent hover:underline">{v.immat}</Link></td>
                <td className="py-3">{v.modele}</td>
                <td className="py-3 font-medium">{v.client}</td>
                <td className="py-3 text-muted-foreground">{v.position.lieu}</td>
                <td className="py-3 text-right tabular-nums">{v.vitesse} km/h</td>
                <td className="py-3 text-center">
                  <span className={"text-xs px-2 py-1 rounded-full " +
                    (v.statut === "normal" ? "bg-success/15 text-success" :
                     v.statut === "alerte" ? "bg-warning/15 text-warning" : "bg-destructive/15 text-destructive")}>
                    {v.statut === "normal" ? "Normal" : v.statut === "alerte" ? "Alerte" : "Coupe-moteur"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent></Card>
    </div>
  ),
});
