import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { formatXOF } from "@/lib/format";
import { dossiers, statutBadge, type DossierStatut } from "@/lib/mock-data";
import { ScorePill } from "./admin.index";
import { Search, SlidersHorizontal, Download, Eye } from "lucide-react";

export const Route = createFileRoute("/admin/dossiers/")({
  head: () => ({ meta: [{ title: "Dossiers de crédit — PCP" }] }),
  component: DossiersList,
});

const statuts: ("Tous" | DossierStatut)[] = ["Tous","Nouveau","En analyse","Validé auto","Comité","Approuvé","Rejeté","En cours","En retard"];

function DossiersList() {
  const [q, setQ] = useState("");
  const [statut, setStatut] = useState<"Tous" | DossierStatut>("Tous");

  const list = dossiers.filter(d =>
    (statut === "Tous" || d.statut === statut) &&
    (q === "" || d.client.toLowerCase().includes(q.toLowerCase()) || d.id.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-3xl font-bold">Dossiers de crédit</h1>
          <p className="text-sm text-muted-foreground mt-1">{list.length} dossier(s) — filtrer, trier, exporter</p>
        </div>
        <Button variant="outline"><Download className="h-4 w-4 mr-1.5" /> Exporter CSV</Button>
      </div>

      <Card className="border-0 shadow-soft">
        <CardContent className="p-6">
          <div className="flex flex-wrap gap-3 items-center">
            <div className="relative flex-1 min-w-[240px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Rechercher par nom, téléphone, réf…" value={q} onChange={e => setQ(e.target.value)} className="pl-9" />
            </div>
            <Select value={statut} onValueChange={(v) => setStatut(v as "Tous" | DossierStatut)}>
              <SelectTrigger className="w-48"><SelectValue /></SelectTrigger>
              <SelectContent>{statuts.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
            </Select>
            <Button variant="outline"><SlidersHorizontal className="h-4 w-4 mr-1.5" /> Plus de filtres</Button>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-sm min-w-[900px]">
              <thead>
                <tr className="text-xs uppercase tracking-widest text-muted-foreground border-b border-border">
                  <th className="text-left py-2.5 font-medium">Référence</th>
                  <th className="text-left py-2.5 font-medium">Client</th>
                  <th className="text-left py-2.5 font-medium">Véhicule</th>
                  <th className="text-right py-2.5 font-medium">Montant</th>
                  <th className="text-right py-2.5 font-medium">Mensualité</th>
                  <th className="text-center py-2.5 font-medium">Score</th>
                  <th className="text-left py-2.5 font-medium pl-3">Statut</th>
                  <th className="text-right py-2.5 font-medium">Action</th>
                </tr>
              </thead>
              <tbody>
                {list.map(d => (
                  <tr key={d.id} className="border-b border-border last:border-0 hover:bg-secondary/50 transition">
                    <td className="py-3">
                      <Link to="/admin/dossiers/$id" params={{ id: d.id }} className="font-mono text-xs text-accent hover:underline">{d.id}</Link>
                      <div className="text-[10px] text-muted-foreground">{d.dateDepot}</div>
                    </td>
                    <td className="py-3">
                      <div className="font-medium">{d.client}</div>
                      <div className="text-xs text-muted-foreground">{d.telephone}</div>
                    </td>
                    <td className="py-3 text-muted-foreground">{d.vehicule}</td>
                    <td className="py-3 text-right font-medium">{formatXOF(d.montant)}</td>
                    <td className="py-3 text-right text-muted-foreground">{formatXOF(d.mensualite)}</td>
                    <td className="py-3 text-center"><ScorePill score={d.score} /></td>
                    <td className="py-3 pl-3">
                      <span className={"text-xs px-2 py-1 rounded-full " + statutBadge(d.statut)}>{d.statut}</span>
                      {d.joursRetard && <div className="text-[10px] text-destructive mt-0.5">J+{d.joursRetard}</div>}
                    </td>
                    <td className="py-3 text-right">
                      <Link to="/admin/dossiers/$id" params={{ id: d.id }}>
                        <Button size="sm" variant="ghost"><Eye className="h-4 w-4" /></Button>
                      </Link>
                    </td>
                  </tr>
                ))}
                {list.length === 0 && (
                  <tr><td colSpan={8} className="py-10 text-center text-muted-foreground">Aucun dossier ne correspond.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
