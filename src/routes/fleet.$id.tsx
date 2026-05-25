import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { vehicules } from "@/lib/mock-data";
import { ArrowLeft, MapPin, Power, AlertTriangle, History, Radio } from "lucide-react";

export const Route = createFileRoute("/fleet/$id")({
  loader: ({ params }) => {
    const v = vehicules.find(x => x.id === params.id);
    if (!v) throw notFound();
    return { v };
  },
  head: ({ params }) => ({ meta: [{ title: `Véhicule ${params.id} — Fleet Monitor` }] }),
  component: Detail,
});

function Detail() {
  const { v } = Route.useLoaderData();
  return (
    <div className="space-y-6">
      <div>
        <Link to="/fleet" className="text-sm text-accent inline-flex items-center gap-1 hover:underline">
          <ArrowLeft className="h-3.5 w-3.5" /> Retour à la carte
        </Link>
        <div className="mt-3 flex items-end justify-between flex-wrap gap-3">
          <div>
            <div className="font-mono text-xs text-muted-foreground">{v.id} · {v.immat}</div>
            <h1 className="text-3xl font-bold mt-0.5">{v.modele}</h1>
            <div className="text-sm text-muted-foreground mt-1">Conducteur : {v.client}</div>
          </div>
        </div>
      </div>

      <Tabs defaultValue="position">
        <TabsList>
          <TabsTrigger value="position"><MapPin className="h-3.5 w-3.5 mr-1.5" /> Localisation</TabsTrigger>
          <TabsTrigger value="historique"><History className="h-3.5 w-3.5 mr-1.5" /> Historique trajets</TabsTrigger>
          <TabsTrigger value="alertes"><AlertTriangle className="h-3.5 w-3.5 mr-1.5" /> Alertes</TabsTrigger>
          <TabsTrigger value="commande"><Power className="h-3.5 w-3.5 mr-1.5" /> Commande à distance</TabsTrigger>
        </TabsList>

        <TabsContent value="position" className="mt-4 grid lg:grid-cols-3 gap-5">
          <Card className="lg:col-span-2 border-0 shadow-soft">
            <CardContent className="p-6">
              <h3 className="font-semibold">Position actuelle</h3>
              <p className="text-sm text-muted-foreground mt-1">📍 {v.position.lieu}</p>
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div className="p-3 bg-secondary rounded-lg"><span className="text-muted-foreground">Latitude :</span> <b>{v.position.lat}</b></div>
                <div className="p-3 bg-secondary rounded-lg"><span className="text-muted-foreground">Longitude :</span> <b>{v.position.lon}</b></div>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3">
                <KP label="Vitesse" v={`${v.vitesse} km/h`} />
                <KP label="Moteur" v={v.moteur ? "Allumé" : "Coupé"} tone={v.moteur ? "success" : "destructive"} />
                <KP label="Dernière MAJ" v={v.derniereMaj} />
              </div>
              <div className="mt-5 pt-5 border-t border-border">
                <div className="text-xs uppercase tracking-widest text-accent font-semibold mb-3">Statistiques du jour</div>
                <div className="grid grid-cols-3 gap-3">
                  <KP label="Distance" v="34 km" />
                  <KP label="Durée moteur" v="2h 14min" />
                  <KP label="Trajets" v="3" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-soft">
            <CardContent className="p-6">
              <h3 className="font-semibold flex items-center gap-2"><Radio className="h-4 w-4 text-accent" /> Boîtier GPS</h3>
              <div className="mt-3 space-y-2 text-sm">
                <Row k="Modèle" v="Teltonika FMB920" />
                <Row k="IMEI" v="352093088124761" />
                <Row k="Batterie" v="98 %" />
                <Row k="Signal GSM" v="Excellent" />
                <Row k="Installation" v="12/11/2024" />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="historique" className="mt-4">
          <Card className="border-0 shadow-soft"><CardContent className="p-6">
            <table className="w-full text-sm">
              <thead><tr className="text-xs uppercase tracking-widest text-muted-foreground border-b border-border">
                <th className="text-left py-2.5 font-medium">Date</th>
                <th className="text-left py-2.5 font-medium">Départ</th>
                <th className="text-left py-2.5 font-medium">Arrivée</th>
                <th className="text-right py-2.5 font-medium">Distance</th>
                <th className="text-right py-2.5 font-medium">Durée</th>
                <th className="text-right py-2.5 font-medium">Vit. max</th>
              </tr></thead>
              <tbody>
                {[
                  ["15/01 08:12","Akpakpa","Cotonou - Ganhi","8 km","18 min","52 km/h"],
                  ["15/01 12:35","Cotonou - Ganhi","Cadjehoun","12 km","24 min","65 km/h"],
                  ["15/01 17:48","Cadjehoun","Akpakpa","14 km","32 min","58 km/h"],
                  ["14/01 07:55","Akpakpa","Abomey-Calavi","18 km","41 min","72 km/h"],
                  ["14/01 18:20","Abomey-Calavi","Akpakpa","19 km","45 min","68 km/h"],
                ].map(r => (
                  <tr key={r.join("-")} className="border-b border-border last:border-0">
                    {r.map((c, i) => <td key={i} className={"py-3 " + (i >= 3 ? "text-right tabular-nums" : "")}>{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent></Card>
        </TabsContent>

        <TabsContent value="alertes" className="mt-4">
          <Card className="border-0 shadow-soft"><CardContent className="p-6 space-y-3">
            {[
              ["15/01 14:22","Vitesse excessive (78 km/h en zone 50)","warning"],
              ["13/01 22:05","Trajet de nuit détecté","muted"],
              ["10/01 09:14","Sortie zone Bénin tentée","destructive"],
            ].map(([d,t,c]) => (
              <div key={d} className={`p-3 rounded-lg border-l-4 bg-${c}/5 border-${c}`}>
                <div className="text-xs text-muted-foreground">{d}</div>
                <div className="text-sm font-medium">{t}</div>
              </div>
            ))}
          </CardContent></Card>
        </TabsContent>

        <TabsContent value="commande" className="mt-4">
          <Card className="border-0 shadow-soft border-l-4 border-l-destructive">
            <CardContent className="p-6">
              <div className="p-3 rounded-lg bg-destructive/10 text-destructive text-sm font-medium mb-5">
                ⚠ Zone critique — toute commande est tracée et requiert confirmation
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <Button size="lg" className="bg-destructive text-destructive-foreground hover:bg-destructive/90 h-14">
                  <Power className="h-5 w-5 mr-2" /> Activer le coupe-moteur
                </Button>
                <Button size="lg" variant="outline" className="border-success text-success hover:bg-success/10 h-14">
                  <Power className="h-5 w-5 mr-2" /> Réactiver le moteur
                </Button>
              </div>
              <div className="mt-6">
                <h4 className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Historique commandes</h4>
                <ol className="mt-3 space-y-2 text-sm">
                  <li className="flex justify-between p-2.5 bg-secondary rounded-lg">
                    <span>14/01 09:22 — Moteur réactivé</span><span className="text-xs text-muted-foreground">admin.dupont</span>
                  </li>
                  <li className="flex justify-between p-2.5 bg-secondary rounded-lg">
                    <span>13/01 17:45 — Coupe-moteur activé (J+18 défaut)</span><span className="text-xs text-muted-foreground">recover.bot</span>
                  </li>
                </ol>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function KP({ label, v, tone }: { label: string; v: string; tone?: "success" | "destructive" }) {
  return (
    <div className="p-3 rounded-lg bg-secondary">
      <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className={"font-bold mt-0.5 " + (tone === "success" ? "text-success" : tone === "destructive" ? "text-destructive" : "")}>{v}</div>
    </div>
  );
}
function Row({ k, v }: { k: string; v: string }) {
  return <div className="flex justify-between"><span className="text-muted-foreground">{k}</span><span className="font-medium">{v}</span></div>;
}
