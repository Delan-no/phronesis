import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart3, Download, FileText } from "lucide-react";

export const Route = createFileRoute("/admin/reporting")({
  head: () => ({ meta: [{ title: "Reporting — PCP" }] }),
  component: () => (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-3"><BarChart3 className="h-7 w-7 text-accent" /> Reporting réglementaire</h1>
        <p className="text-sm text-muted-foreground mt-1">Exports PDF/Excel pour BCEAO, commissaire aux comptes, investisseurs</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          "Rapport mensuel BCEAO",
          "État du portefeuille",
          "Indicateurs prudentiels",
          "Rapport impayés > 30j",
          "Tableau d'amortissement global",
          "Synthèse trimestrielle CAC",
        ].map(r => (
          <Card key={r} className="border-0 shadow-soft hover:shadow-elegant transition">
            <CardContent className="p-5">
              <div className="h-10 w-10 rounded-lg bg-accent/10 text-accent grid place-items-center"><FileText className="h-5 w-5" /></div>
              <div className="mt-4 font-semibold">{r}</div>
              <div className="text-xs text-muted-foreground mt-1">Dernière génération : 31/12/2024</div>
              <div className="mt-4 flex gap-2">
                <Button size="sm" variant="outline" className="flex-1"><Download className="h-3.5 w-3.5 mr-1" /> PDF</Button>
                <Button size="sm" variant="outline" className="flex-1"><Download className="h-3.5 w-3.5 mr-1" /> Excel</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  ),
});
