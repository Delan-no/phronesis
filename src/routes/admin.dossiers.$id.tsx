import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { dossiers, statutBadge } from "@/lib/mock-data";
import { formatXOF } from "@/lib/format";
import {
  ArrowLeft, Check, X, FileText, Brain, MessageSquare, Activity,
  Smartphone, Banknote, TrendingUp, TrendingDown,
} from "lucide-react";

export const Route = createFileRoute("/admin/dossiers/$id")({
  loader: ({ params }) => {
    const d = dossiers.find(x => x.id === params.id);
    if (!d) throw notFound();
    return { d };
  },
  head: ({ params }) => ({ meta: [{ title: `Dossier ${params.id} — PCP` }] }),
  component: Detail,
});

function Detail() {
  const { d } = Route.useLoaderData();
  return (
    <div className="space-y-6">
      <div>
        <Link to="/admin/dossiers" className="text-sm text-accent inline-flex items-center gap-1 hover:underline">
          <ArrowLeft className="h-3.5 w-3.5" /> Retour aux dossiers
        </Link>
        <div className="mt-3 flex items-end justify-between flex-wrap gap-3">
          <div>
            <div className="font-mono text-xs text-muted-foreground">{d.id}</div>
            <h1 className="text-3xl font-bold mt-0.5">{d.client}</h1>
            <div className="text-sm text-muted-foreground mt-1">{d.vehicule} · {d.telephone}</div>
          </div>
          <div className="flex items-center gap-2">
            <span className={"text-xs px-2.5 py-1 rounded-full " + statutBadge(d.statut)}>{d.statut}</span>
            {d.statut === "Comité" || d.statut === "En analyse" ? (
              <>
                <Button variant="outline" className="text-destructive border-destructive/30 hover:bg-destructive/10"><X className="h-4 w-4 mr-1.5" /> Rejeter</Button>
                <Button className="bg-success text-success-foreground hover:bg-success/90"><Check className="h-4 w-4 mr-1.5" /> Approuver</Button>
              </>
            ) : (
              <Button variant="outline"><FileText className="h-4 w-4 mr-1.5" /> Contrat</Button>
            )}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-4">
        <KPI label="Montant demandé" value={formatXOF(d.montant)} />
        <KPI label="Mensualité" value={formatXOF(d.mensualite)} />
        <KPI label="Durée" value={`${d.duree} mois`} />
        <KPI label="Score IA" value={String(d.score)} tone={d.score >= 650 ? "success" : "warning"} />
      </div>

      <Tabs defaultValue="resume">
        <TabsList>
          <TabsTrigger value="resume">Résumé</TabsTrigger>
          <TabsTrigger value="scoring"><Brain className="h-3.5 w-3.5 mr-1.5" /> Scoring IA</TabsTrigger>
          <TabsTrigger value="documents"><FileText className="h-3.5 w-3.5 mr-1.5" /> Documents</TabsTrigger>
          <TabsTrigger value="paiements"><Banknote className="h-3.5 w-3.5 mr-1.5" /> Paiements</TabsTrigger>
          <TabsTrigger value="historique"><Activity className="h-3.5 w-3.5 mr-1.5" /> Historique</TabsTrigger>
        </TabsList>

        <TabsContent value="resume" className="mt-4 grid lg:grid-cols-3 gap-5">
          <Card className="lg:col-span-2 border-0 shadow-soft">
            <CardContent className="p-6 space-y-5">
              <Section title="Identité">
                <Grid>
                  <Item k="Nom complet" v={d.client} />
                  <Item k="Téléphone" v={d.telephone} />
                  <Item k="CNI" v="A12345678" />
                  <Item k="Date naissance" v="14/03/1987" />
                  <Item k="Adresse" v="Cotonou, Akpakpa, Rue 234" />
                  <Item k="Profession" v="Ingénieur informatique" />
                </Grid>
              </Section>
              <Section title="Capacité financière">
                <Grid>
                  <Item k="Revenu net" v={formatXOF(680000) + " / mois"} />
                  <Item k="Ancienneté" v="5 ans" />
                  <Item k="Charges déclarées" v={formatXOF(180000)} />
                  <Item k="Reste à vivre" v={formatXOF(229500)} />
                </Grid>
              </Section>
              <Section title="Véhicule financé">
                <Grid>
                  <Item k="Marque/modèle" v={d.vehicule} />
                  <Item k="Kilométrage" v="45 000 km" />
                  <Item k="Vendeur" v="CFAO Motors Bénin" />
                  <Item k="Valeur expertise" v={formatXOF(d.montant)} />
                </Grid>
              </Section>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-soft">
            <CardContent className="p-6">
              <h3 className="font-semibold flex items-center gap-2"><MessageSquare className="h-4 w-4 text-accent" /> Notes du comité</h3>
              <div className="mt-3 space-y-3">
                <Note who="A. KÉTÉ" date="14/01 16:22" body="Profil solide, justificatifs cohérents. Favorable." />
                <Note who="S. DUPONT" date="14/01 14:05" body="Score IA > 700, ratio mensualité/revenu = 40%. OK procédure auto." />
              </div>
              <textarea className="mt-4 w-full text-sm p-3 rounded-lg border border-border bg-background" rows={3} placeholder="Ajouter une note…" />
              <Button size="sm" className="mt-2 bg-accent text-accent-foreground hover:bg-accent/90">Publier</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="scoring" className="mt-4">
          <Scoring score={d.score} />
        </TabsContent>

        <TabsContent value="documents" className="mt-4">
          <Card className="border-0 shadow-soft"><CardContent className="p-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {["CNI recto","CNI verso","Justificatif domicile","Bulletin salaire Déc","Bulletin salaire Nov","Bulletin salaire Oct","Relevé bancaire 6m","Carte grise véhicule"].map(n => (
                <div key={n} className="p-4 rounded-xl border border-border bg-secondary/30 flex items-center gap-3">
                  <FileText className="h-5 w-5 text-accent" />
                  <div className="flex-1">
                    <div className="text-sm font-medium">{n}</div>
                    <div className="text-xs text-success">OCR validé ✓</div>
                  </div>
                  <Button size="sm" variant="ghost">Voir</Button>
                </div>
              ))}
            </div>
          </CardContent></Card>
        </TabsContent>

        <TabsContent value="paiements" className="mt-4">
          <Card className="border-0 shadow-soft"><CardContent className="p-6">
            <div className="flex items-center gap-3 p-4 rounded-lg bg-secondary/40 mb-4">
              <Smartphone className="h-5 w-5 text-accent" />
              <div className="flex-1">
                <div className="font-medium text-sm">Mode de paiement : MTN Mobile Money</div>
                <div className="text-xs text-muted-foreground">N° associé : +229 97 12 34 56 · Prélèvement le 5 de chaque mois</div>
              </div>
              <span className="text-xs px-2 py-1 rounded-full bg-success/15 text-success">Actif</span>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs uppercase tracking-widest text-muted-foreground border-b border-border">
                  <th className="text-left py-2.5 font-medium">Échéance</th>
                  <th className="text-left py-2.5 font-medium">Type</th>
                  <th className="text-right py-2.5 font-medium">Montant</th>
                  <th className="text-left py-2.5 font-medium pl-3">Statut</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["05/02/2025","Mensualité","À venir","warning"],
                  ["05/01/2025","Mensualité","Payé","success"],
                  ["05/12/2024","Mensualité","Payé","success"],
                  ["05/11/2024","Mensualité","Payé","success"],
                ].map(([dt, t, s, tone]) => (
                  <tr key={dt} className="border-b border-border last:border-0">
                    <td className="py-3">{dt}</td>
                    <td className="py-3">{t}</td>
                    <td className="py-3 text-right font-medium">{formatXOF(d.mensualite)}</td>
                    <td className="py-3 pl-3"><span className={`text-xs px-2 py-1 rounded-full bg-${tone}/15 text-${tone}`}>{s}</span></td>
                  </tr>
                ))}

              </tbody>
            </table>
          </CardContent></Card>
        </TabsContent>

        <TabsContent value="historique" className="mt-4">
          <Card className="border-0 shadow-soft"><CardContent className="p-6">
            <ol className="relative border-l border-border ml-3 space-y-6">
              {[
                ["14/01 16:22","Dossier approuvé par S. DUPONT","success"],
                ["14/01 14:05","Score IA calculé : 742","accent"],
                ["13/01 11:30","OCR documents : 100 % validés","accent"],
                ["13/01 10:12","Dossier déposé par le client","muted"],
              ].map(([d,t,c]) => (
                <li key={d} className="ml-5">
                  <span className={`absolute -left-1.5 mt-1.5 h-3 w-3 rounded-full ring-4 ring-card bg-${c === 'muted' ? 'muted-foreground' : c}`}></span>
                  <div className="text-xs text-muted-foreground">{d}</div>
                  <div className="font-medium">{t}</div>
                </li>
              ))}
            </ol>
          </CardContent></Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function Scoring({ score }: { score: number }) {
  const max = 850, min = 300;
  const pct = ((score - min) / (max - min)) * 100;
  return (
    <div className="grid lg:grid-cols-3 gap-5">
      <Card className="lg:col-span-1 border-0 shadow-soft bg-gradient-to-br from-primary to-[oklch(0.18_0.06_258)] text-white">
        <CardContent className="p-6">
          <div className="text-xs uppercase tracking-widest text-gold">Score Phronesis IA</div>
          <div className="mt-4 flex items-end gap-2">
            <span className="text-6xl font-bold tabular-nums">{score}</span>
            <span className="text-white/60 mb-2 text-sm">/ 850</span>
          </div>
          <div className="mt-3">
            <div className="h-2 bg-white/15 rounded-full overflow-hidden">
              <div className="h-full bg-accent rounded-full" style={{ width: `${pct}%` }} />
            </div>
            <div className="flex justify-between text-[10px] text-white/55 mt-1">
              <span>300</span><span>500</span><span>650</span><span>750</span><span>850</span>
            </div>
          </div>
          <div className="mt-5 p-3 rounded-lg bg-white/10 text-sm">
            <span className="text-success font-semibold">✓ Procédure automatique</span> — score &gt; 650, dossier validé sans passage en comité.
          </div>
        </CardContent>
      </Card>

      <Card className="lg:col-span-2 border-0 shadow-soft">
        <CardContent className="p-6">
          <h3 className="font-semibold">Détail du scoring</h3>
          <p className="text-xs text-muted-foreground">Pondération des 6 axes du modèle ML</p>
          <div className="mt-5 space-y-4">
            <Axis label="Capacité de remboursement" weight="30%" score={88} delta="+" />
            <Axis label="Historique Mobile Money (6 mois)" weight="25%" score={76} delta="+" />
            <Axis label="Stabilité professionnelle" weight="15%" score={82} delta="+" />
            <Axis label="Open Banking (cash-flow)" weight="15%" score={68} delta="+" />
            <Axis label="Patrimoine déclaré" weight="10%" score={55} delta="-" />
            <Axis label="Qualité du dossier (OCR)" weight="5%" score={95} delta="+" />
          </div>
          <div className="mt-5 pt-5 border-t border-border grid sm:grid-cols-2 gap-3 text-sm">
            <Recommendation type="ok" text="Profil cohérent — ratios financiers dans les normes." />
            <Recommendation type="warn" text="Patrimoine déclaré faible — suggérer co-emprunteur sur dossiers plus risqués." />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function Axis({ label, weight, score, delta }: { label: string; weight: string; score: number; delta: "+" | "-" }) {
  return (
    <div>
      <div className="flex justify-between text-sm">
        <span className="font-medium">{label}</span>
        <span className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">pondération {weight}</span>
          <span className="font-bold tabular-nums">{score}/100</span>
          {delta === "+" ? <TrendingUp className="h-3.5 w-3.5 text-success" /> : <TrendingDown className="h-3.5 w-3.5 text-warning" />}
        </span>
      </div>
      <Progress value={score} className="mt-1.5" />
    </div>
  );
}

function Recommendation({ type, text }: { type: "ok" | "warn"; text: string }) {
  const cls = type === "ok" ? "bg-success/10 text-success border-success/20" : "bg-warning/10 text-warning border-warning/20";
  return <div className={"p-3 rounded-lg border text-xs " + cls}>{text}</div>;
}

function KPI({ label, value, tone }: { label: string; value: string; tone?: "success" | "warning" }) {
  return (
    <Card className="border-0 shadow-soft">
      <CardContent className="p-5">
        <div className="text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
        <div className={"mt-2 text-2xl font-bold tabular-nums " + (tone === "success" ? "text-success" : tone === "warning" ? "text-warning" : "")}>{value}</div>
      </CardContent>
    </Card>
  );
}
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (<div><div className="text-xs uppercase tracking-widest text-accent font-semibold mb-3">{title}</div>{children}</div>);
}
function Grid({ children }: { children: React.ReactNode }) {
  return <div className="grid sm:grid-cols-2 gap-x-6 gap-y-3">{children}</div>;
}
function Item({ k, v }: { k: string; v: string }) {
  return (<div><dt className="text-xs text-muted-foreground">{k}</dt><dd className="text-sm font-medium">{v}</dd></div>);
}
function Note({ who, date, body }: { who: string; date: string; body: string }) {
  return (
    <div className="p-3 rounded-lg bg-secondary/60">
      <div className="flex items-center justify-between text-xs"><span className="font-semibold">{who}</span><span className="text-muted-foreground">{date}</span></div>
      <p className="text-sm mt-1">{body}</p>
    </div>
  );
}
