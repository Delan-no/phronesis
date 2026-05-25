import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { vehicules, type Vehicule } from "@/lib/mock-data";
import { MapPin, Navigation, Power, Gauge, Clock, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/fleet/")({
  head: () => ({ meta: [{ title: "Carte flotte — PCP Fleet Monitor" }] }),
  component: FleetMap,
});

const statusColor = (s: Vehicule["statut"]) =>
  s === "normal" ? "var(--color-success)" : s === "alerte" ? "var(--color-warning)" : "var(--color-destructive)";
const statusLabel = (s: Vehicule["statut"]) =>
  s === "normal" ? "Normal" : s === "alerte" ? "Alerte" : "Coupe-moteur";

function FleetMap() {
  const [sel, setSel] = useState<Vehicule>(vehicules[0]);

  // Cotonou region bounds
  const bounds = { latMin: 6.30, latMax: 6.52, lonMin: 2.34, lonMax: 2.62 };
  const proj = (lat: number, lon: number) => ({
    x: ((lon - bounds.lonMin) / (bounds.lonMax - bounds.lonMin)) * 100,
    y: 100 - ((lat - bounds.latMin) / (bounds.latMax - bounds.latMin)) * 100,
  });

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-3xl font-bold">Carte flotte temps réel</h1>
          <p className="text-sm text-muted-foreground mt-1">{vehicules.length} véhicules suivis — mise à jour toutes les 30s</p>
        </div>
        <div className="flex gap-3">
          <Legend color="var(--color-success)" label="Normal" n={vehicules.filter(v=>v.statut==="normal").length} />
          <Legend color="var(--color-warning)" label="Alerte" n={vehicules.filter(v=>v.statut==="alerte").length} />
          <Legend color="var(--color-destructive)" label="Coupe-moteur" n={vehicules.filter(v=>v.statut==="coupe").length} />
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        <Card className="lg:col-span-2 border-0 shadow-soft overflow-hidden">
          <div className="relative bg-[oklch(0.92_0.02_220)] aspect-[4/3]" style={{
            backgroundImage:
              "radial-gradient(circle at 20% 30%, oklch(0.85 0.08 200) 0%, transparent 35%)," +
              "radial-gradient(circle at 70% 60%, oklch(0.86 0.06 180) 0%, transparent 30%)," +
              "linear-gradient(135deg, oklch(0.94 0.015 220), oklch(0.90 0.025 215))",
          }}>
            {/* Grid */}
            <svg className="absolute inset-0 w-full h-full opacity-30" preserveAspectRatio="none" viewBox="0 0 100 100">
              {Array.from({ length: 11 }).map((_, i) => (
                <g key={i}>
                  <line x1={i*10} y1="0" x2={i*10} y2="100" stroke="oklch(0.5 0.05 220)" strokeWidth="0.1" />
                  <line x1="0" y1={i*10} x2="100" y2={i*10} stroke="oklch(0.5 0.05 220)" strokeWidth="0.1" />
                </g>
              ))}
              {/* Fake roads */}
              <path d="M5,55 Q40,40 95,50" stroke="oklch(0.7 0.02 220)" strokeWidth="0.8" fill="none" />
              <path d="M30,5 Q35,50 40,95" stroke="oklch(0.7 0.02 220)" strokeWidth="0.6" fill="none" />
              <path d="M60,10 Q55,55 70,95" stroke="oklch(0.7 0.02 220)" strokeWidth="0.6" fill="none" />
            </svg>

            <div className="absolute top-3 left-3 px-3 py-1.5 bg-card/90 backdrop-blur rounded-lg text-xs font-medium">
              Cotonou · Abomey-Calavi · Porto-Novo
            </div>

            {vehicules.map(v => {
              const p = proj(v.position.lat, v.position.lon);
              const isSel = v.id === sel.id;
              return (
                <button
                  key={v.id}
                  onClick={() => setSel(v)}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group"
                  style={{ left: `${p.x}%`, top: `${p.y}%` }}
                >
                  <span className="absolute inset-0 rounded-full animate-ping" style={{ background: statusColor(v.statut), opacity: 0.3 }} />
                  <span
                    className={"relative block h-4 w-4 rounded-full border-2 border-white shadow-md transition-transform " + (isSel ? "scale-150" : "group-hover:scale-125")}
                    style={{ background: statusColor(v.statut) }}
                  />
                  {isSel && (
                    <span className="absolute left-1/2 -translate-x-1/2 top-6 whitespace-nowrap px-2 py-1 rounded-md bg-primary text-white text-[10px] font-medium shadow-md">
                      {v.immat}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </Card>

        <Card className="border-0 shadow-soft">
          <CardContent className="p-6">
            <div className="text-xs uppercase tracking-widest text-accent font-semibold">Véhicule sélectionné</div>
            <h3 className="mt-1 text-xl font-bold">{sel.client}</h3>
            <div className="text-sm text-muted-foreground">{sel.modele}</div>
            <div className="mt-1 font-mono text-xs px-2 py-1 inline-block rounded bg-secondary">{sel.immat}</div>

            <div className="mt-5 space-y-3">
              <Row icon={<MapPin className="h-4 w-4" />} k="Position" v={sel.position.lieu} />
              <Row icon={<Gauge className="h-4 w-4" />} k="Vitesse" v={`${sel.vitesse} km/h`} />
              <Row icon={<Power className="h-4 w-4" />} k="Moteur" v={sel.moteur ? "Allumé" : "Coupé"} tone={sel.moteur ? "success" : "destructive"} />
              <Row icon={<Clock className="h-4 w-4" />} k="Dernière MAJ" v={sel.derniereMaj} />
            </div>

            <div className="mt-5 p-3 rounded-lg" style={{ background: `color-mix(in oklab, ${statusColor(sel.statut)} 12%, transparent)` }}>
              <div className="text-xs font-semibold" style={{ color: statusColor(sel.statut) }}>● Statut : {statusLabel(sel.statut)}</div>
            </div>

            <Link to="/fleet/$id" params={{ id: sel.id }}>
              <Button className="mt-5 w-full bg-accent text-accent-foreground hover:bg-accent/90">
                <Navigation className="h-4 w-4 mr-1.5" /> Voir fiche complète <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function Legend({ color, label, n }: { color: string; label: string; n: number }) {
  return (
    <div className="flex items-center gap-2 text-sm px-3 py-1.5 rounded-lg bg-card border border-border">
      <span className="h-2.5 w-2.5 rounded-full" style={{ background: color }} />
      <span className="font-medium">{label}</span>
      <span className="text-muted-foreground tabular-nums">×{n}</span>
    </div>
  );
}
function Row({ icon, k, v, tone }: { icon: React.ReactNode; k: string; v: string; tone?: "success" | "destructive" }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-muted-foreground">{icon}</span>
      <div className="flex-1">
        <div className="text-xs text-muted-foreground">{k}</div>
        <div className={"text-sm font-medium " + (tone === "success" ? "text-success" : tone === "destructive" ? "text-destructive" : "")}>{v}</div>
      </div>
    </div>
  );
}
