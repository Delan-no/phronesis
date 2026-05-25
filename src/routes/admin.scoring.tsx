import { createFileRoute, Link } from "@tanstack/react-router";
import { Card, CardContent } from "@/components/ui/card";
import { Brain, ArrowRight } from "lucide-react";
import { dossiers } from "@/lib/mock-data";
import { ScorePill } from "./admin.index";

export const Route = createFileRoute("/admin/scoring")({
  head: () => ({ meta: [{ title: "Scoring IA — PCP" }] }),
  component: () => (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-3"><Brain className="h-7 w-7 text-accent" /> Scoring IA — vue globale</h1>
        <p className="text-sm text-muted-foreground mt-1">Modèle ML calibré sur 6 axes — entraînement hebdomadaire</p>
      </div>
      <Card className="border-0 shadow-soft">
        <CardContent className="p-6">
          <h3 className="font-semibold mb-4">Derniers scores calculés</h3>
          <table className="w-full text-sm">
            <thead><tr className="text-xs uppercase tracking-widest text-muted-foreground border-b border-border">
              <th className="text-left py-2.5 font-medium">Dossier</th>
              <th className="text-left py-2.5 font-medium">Client</th>
              <th className="text-center py-2.5 font-medium">Score</th>
              <th className="text-right py-2.5 font-medium">Action</th>
            </tr></thead>
            <tbody>
              {dossiers.map(d => (
                <tr key={d.id} className="border-b border-border last:border-0">
                  <td className="py-3 font-mono text-xs text-accent">{d.id}</td>
                  <td className="py-3 font-medium">{d.client}</td>
                  <td className="py-3 text-center"><ScorePill score={d.score} /></td>
                  <td className="py-3 text-right">
                    <Link to="/admin/dossiers/$id" params={{ id: d.id }} className="text-accent text-xs inline-flex items-center gap-1 hover:underline">
                      Détail <ArrowRight className="h-3 w-3" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  ),
});
