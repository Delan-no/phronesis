import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PublicHeader } from "@/components/site/PublicHeader";
import { Footer } from "@/components/site/Footer";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { formatXOF, monthlyPayment } from "@/lib/format";
import {
  ArrowRight, ShieldCheck, Clock, Smartphone, Sparkles, FileCheck2,
  Banknote, TrendingUp, MapPin, BarChart3,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PCP — Crédit auto 100% digital, décision en 72h" },
      { name: "description", content: "Simulez votre crédit automobile en 30 secondes. Phronesis Capital Partners — financement auto au Bénin, sans garantie immobilière." },
    ],
  }),
  component: Landing,
});

const TEG = 22;

function Landing() {
  const [prix, setPrix] = useState(8000000);
  const [duree, setDuree] = useState(48);
  const mensualite = useMemo(() => monthlyPayment(prix, TEG, duree), [prix, duree]);
  const cout = mensualite * duree;

  return (
    <div className="min-h-screen flex flex-col">
      <div className="relative bg-hero-gradient text-white">
        <div className="absolute inset-0 bg-grid opacity-[0.07]" />
        <PublicHeader transparent />
        <div className="relative mx-auto max-w-7xl px-6 pt-32 pb-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              Première plateforme de crédit auto digitale en Bénin
            </div>
            <h1 className="mt-6 text-5xl md:text-6xl font-bold leading-[1.05]">
              Votre véhicule. <span className="text-gradient-gold">Maintenant.</span>
            </h1>
            <p className="mt-5 text-lg text-white/75 max-w-xl">
              Financement automobile rapide, sécurisé, 100 % digital. Simulation instantanée, dossier en ligne, décision en 72 heures.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/inscription">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 h-12 px-6">
                  Faire ma demande <ArrowRight className="ml-1.5 h-4 w-4" />
                </Button>
              </Link>
              <a href="#process">
                <Button size="lg" variant="outline" className="h-12 px-6 bg-transparent text-white border-white/30 hover:bg-white/10 hover:text-white">
                  Comment ça marche
                </Button>
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-6 text-sm text-white/70">
              <Tick>Décision en 72h</Tick>
              <Tick>Sans garantie immobilière</Tick>
              <Tick>100 % sécurisé · BCEAO</Tick>
            </div>
          </div>

          <Card className="bg-white/95 backdrop-blur border-0 shadow-elegant text-foreground">
            <CardContent className="p-7">
              <div className="text-xs uppercase tracking-widest text-accent font-semibold">Simulateur</div>
              <h2 className="mt-1 text-2xl font-bold">Calculez votre mensualité</h2>

              <div className="mt-6 space-y-6">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <label className="font-medium">Prix du véhicule</label>
                    <span className="text-accent font-semibold">{formatXOF(prix)}</span>
                  </div>
                  <Input
                    type="number"
                    value={prix}
                    onChange={(e) => setPrix(Number(e.target.value) || 0)}
                    className="text-lg font-semibold"
                  />
                  <Slider
                    className="mt-3"
                    min={1000000} max={30000000} step={100000}
                    value={[prix]}
                    onValueChange={(v) => setPrix(v[0])}
                  />
                  <div className="mt-1 flex justify-between text-[11px] text-muted-foreground">
                    <span>1 M FCFA</span><span>30 M FCFA</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <label className="font-medium">Durée</label>
                    <span className="text-accent font-semibold">{duree} mois</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {[24, 36, 48, 60].map((d) => (
                      <button
                        key={d}
                        onClick={() => setDuree(d)}
                        className={
                          "h-10 rounded-lg border text-sm font-medium transition " +
                          (duree === d
                            ? "bg-primary text-primary-foreground border-primary"
                            : "border-border hover:border-primary")
                        }
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl bg-gradient-to-br from-primary to-[oklch(0.18_0.06_258)] text-white p-5">
                  <div className="text-xs uppercase tracking-widest text-white/60">Mensualité estimée</div>
                  <div className="text-3xl font-bold mt-1">{formatXOF(mensualite)}</div>
                  <div className="mt-3 pt-3 border-t border-white/10 grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <div className="text-white/60">Coût total</div>
                      <div className="font-semibold text-white">{formatXOF(cout)}</div>
                    </div>
                    <div>
                      <div className="text-white/60">TEG</div>
                      <div className="font-semibold text-white">{TEG} % / an</div>
                    </div>
                  </div>
                </div>

                <Link to="/inscription">
                  <Button className="w-full h-12 bg-accent text-accent-foreground hover:bg-accent/90 font-semibold">
                    Faire ma demande <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <p className="text-[11px] text-muted-foreground text-center">
                  Simulation à titre indicatif — non contractuelle.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Process */}
      <section id="process" className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <div className="text-xs uppercase tracking-widest text-accent font-semibold">Processus</div>
            <h2 className="mt-2 text-4xl font-bold">Votre crédit auto en 4 étapes</h2>
            <p className="mt-3 text-muted-foreground">Un parcours entièrement digital, du simulateur au volant.</p>
          </div>
          <div className="mt-14 grid md:grid-cols-4 gap-6">
            {[
              { n: "01", t: "Simulation", d: "Estimez votre mensualité en 30s.", i: <BarChart3 className="h-5 w-5" /> },
              { n: "02", t: "Dossier en ligne", d: "Formulaire et documents OCR.", i: <FileCheck2 className="h-5 w-5" /> },
              { n: "03", t: "Décision 72h", d: "Scoring IA + comité de crédit.", i: <ShieldCheck className="h-5 w-5" /> },
              { n: "04", t: "Au volant", d: "Signature + paiement Mobile Money.", i: <Banknote className="h-5 w-5" /> },
            ].map((s) => (
              <div key={s.n} className="relative p-6 rounded-2xl border border-border bg-card">
                <div className="flex items-center justify-between">
                  <div className="h-10 w-10 rounded-lg bg-accent/10 text-accent grid place-items-center">{s.i}</div>
                  <span className="text-3xl font-display font-bold text-muted-foreground/30">{s.n}</span>
                </div>
                <div className="mt-4 font-semibold">{s.t}</div>
                <div className="text-sm text-muted-foreground mt-1">{s.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="produit" className="py-24 bg-secondary">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-3 gap-6">
          {[
            { i: <Clock className="h-5 w-5" />, t: "Décision en 72h", d: "Scoring IA en temps réel, comité de crédit hebdo." },
            { i: <Smartphone className="h-5 w-5" />, t: "Paiement Mobile Money", d: "Prélèvement automatique MTN MoMo & Moov Africa." },
            { i: <MapPin className="h-5 w-5" />, t: "Fleet Monitor GPS", d: "Localisation temps réel, coupe-moteur à distance." },
            { i: <ShieldCheck className="h-5 w-5" />, t: "Sécurité bancaire", d: "Conforme BCEAO — chiffrement AES-256 — JWT." },
            { i: <Banknote className="h-5 w-5" />, t: "Sans apport caché", d: "TEG transparent — pas de frais cachés." },
            { i: <TrendingUp className="h-5 w-5" />, t: "Suivi en temps réel", d: "Espace client : échéances, paiements, documents." },
          ].map((f) => (
            <div key={f.t} className="p-6 rounded-2xl bg-card border border-border hover:shadow-soft transition">
              <div className="h-10 w-10 rounded-lg bg-accent/10 text-accent grid place-items-center">{f.i}</div>
              <div className="mt-4 font-semibold">{f.t}</div>
              <div className="text-sm text-muted-foreground mt-1">{f.d}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-[0.05]" />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold">Prêt à conduire votre véhicule ?</h2>
          <p className="mt-4 text-white/70 text-lg">Créez votre compte en 2 minutes. Aucun engagement.</p>
          <div className="mt-8 flex justify-center gap-3">
            <Link to="/inscription">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 h-12 px-7">
                Ouvrir un compte <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function Tick({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2">
      <span className="h-5 w-5 rounded-full bg-accent/20 grid place-items-center">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
      </span>
      {children}
    </div>
  );
}
