import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PublicHeader } from "@/components/site/PublicHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { formatXOF, monthlyPayment } from "@/lib/format";
import { ArrowLeft, ArrowRight, Upload, FileText, CheckCircle2, Loader2, Camera } from "lucide-react";

export const Route = createFileRoute("/demande")({
  head: () => ({ meta: [{ title: "Ma demande de financement — PCP" }] }),
  component: Demande,
});

const steps = ["Identité", "Véhicule & Financement", "Documents", "Récapitulatif"];

function Demande() {
  const [step, setStep] = useState(0);
  const [montant, setMontant] = useState(8500000);
  const [duree, setDuree] = useState(48);
  const mens = useMemo(() => monthlyPayment(montant, 22, duree), [montant, duree]);
  const nav = useNavigate();

  return (
    <div className="min-h-screen bg-secondary flex flex-col">
      <PublicHeader />
      <main className="flex-1 mx-auto max-w-5xl w-full px-6 py-10">
        {/* Stepper */}
        <ol className="grid grid-cols-4 gap-2 mb-8">
          {steps.map((s, i) => (
            <li key={s} className="flex items-center gap-3">
              <div className={
                "h-9 w-9 rounded-full grid place-items-center text-sm font-bold shrink-0 " +
                (i < step ? "bg-success text-success-foreground"
                : i === step ? "bg-accent text-accent-foreground"
                : "bg-muted text-muted-foreground")
              }>
                {i < step ? <CheckCircle2 className="h-4 w-4" /> : i + 1}
              </div>
              <div className="hidden md:block">
                <div className={"text-[10px] uppercase tracking-widest " + (i === step ? "text-accent" : "text-muted-foreground")}>
                  Étape {i + 1}
                </div>
                <div className={"text-sm font-medium " + (i <= step ? "text-foreground" : "text-muted-foreground")}>
                  {s}
                </div>
              </div>
            </li>
          ))}
        </ol>

        <Card className="border-0 shadow-soft">
          <CardContent className="p-8">
            {step === 0 && <StepIdentite />}
            {step === 1 && (
              <StepVehicule
                montant={montant} setMontant={setMontant}
                duree={duree} setDuree={setDuree} mens={mens}
              />
            )}
            {step === 2 && <StepDocuments />}
            {step === 3 && <StepRecap montant={montant} duree={duree} mens={mens} />}
          </CardContent>
        </Card>

        <div className="mt-6 flex items-center justify-between">
          <Button
            variant="outline"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1) as 0 | 1 | 2 | 3)}
          >
            <ArrowLeft className="h-4 w-4 mr-1.5" /> Précédent
          </Button>
          {step < 3 ? (
            <Button
              onClick={() => setStep((s) => Math.min(3, s + 1) as 0 | 1 | 2 | 3)}
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              Continuer <ArrowRight className="h-4 w-4 ml-1.5" />
            </Button>
          ) : (
            <Button
              onClick={() => nav({ to: "/dashboard" })}
              className="bg-success text-success-foreground hover:bg-success/90"
            >
              Confirmer & signer <CheckCircle2 className="h-4 w-4 ml-1.5" />
            </Button>
          )}
        </div>
      </main>
    </div>
  );
}

function StepIdentite() {
  return (
    <div>
      <h2 className="text-2xl font-bold">Identité & situation</h2>
      <p className="text-sm text-muted-foreground mt-1">Renseignez vos informations personnelles.</p>
      <div className="mt-6 grid md:grid-cols-2 gap-4">
        <Field label="Prénom *"><Input defaultValue="Jean-Pierre" /></Field>
        <Field label="Nom *"><Input defaultValue="ADJOVI" /></Field>
        <Field label="Date de naissance *"><Input type="date" /></Field>
        <Field label="Lieu de naissance *"><Input placeholder="Cotonou" /></Field>
        <Field label="Numéro CNI *"><Input placeholder="A12345678" /></Field>
        <Field label="Situation matrimoniale *">
          <Select><SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="celibataire">Célibataire</SelectItem>
              <SelectItem value="marie">Marié(e)</SelectItem>
              <SelectItem value="divorce">Divorcé(e)</SelectItem>
              <SelectItem value="veuf">Veuf/veuve</SelectItem>
            </SelectContent>
          </Select>
        </Field>
        <Field label="Profession *"><Input placeholder="Ingénieur informatique" /></Field>
        <Field label="Employeur"><Input placeholder="Société XYZ" /></Field>
        <Field label="Revenu mensuel net (FCFA) *"><Input type="number" placeholder="450000" /></Field>
        <Field label="Ancienneté (années) *"><Input type="number" placeholder="3" /></Field>
        <div className="md:col-span-2">
          <Field label="Adresse *"><Input placeholder="Quartier, rue, ville" /></Field>
        </div>
      </div>
    </div>
  );
}

function StepVehicule({ montant, setMontant, duree, setDuree, mens }: {
  montant: number; setMontant: (n: number) => void;
  duree: number; setDuree: (n: number) => void;
  mens: number;
}) {
  return (
    <div>
      <h2 className="text-2xl font-bold">Véhicule & financement</h2>
      <p className="text-sm text-muted-foreground mt-1">Décrivez le véhicule et le plan de financement souhaité.</p>

      <div className="mt-6 grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <Field label="Marque *">
            <Select><SelectTrigger><SelectValue placeholder="Toyota" /></SelectTrigger>
              <SelectContent>
                {["Toyota","Hyundai","Kia","Suzuki","Renault","Nissan","Honda"].map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}
              </SelectContent>
            </Select>
          </Field>
          <Field label="Modèle *"><Input placeholder="Corolla" /></Field>
          <Field label="Année *"><Input type="number" placeholder="2021" /></Field>
          <Field label="Kilométrage"><Input type="number" placeholder="45000" /></Field>
          <Field label="Vendeur (concessionnaire)">
            <Select><SelectTrigger><SelectValue placeholder="CFAO Motors Bénin" /></SelectTrigger>
              <SelectContent>
                {["CFAO Motors Bénin","SDA Bénin","Vendeur particulier"].map(v => <SelectItem key={v} value={v}>{v}</SelectItem>)}
              </SelectContent>
            </Select>
          </Field>
        </div>

        <div className="rounded-2xl border border-border bg-secondary/50 p-6">
          <div className="text-xs uppercase tracking-widest text-accent font-semibold">Plan de financement</div>
          <Field label="Prix du véhicule (FCFA) *">
            <Input type="number" value={montant} onChange={e => setMontant(Number(e.target.value)||0)} />
          </Field>
          <div className="mt-4">
            <Label className="text-xs uppercase tracking-wide text-muted-foreground">Durée</Label>
            <div className="mt-2 grid grid-cols-4 gap-2">
              {[24, 36, 48, 60].map(d => (
                <button key={d} type="button" onClick={() => setDuree(d)}
                  className={"h-10 rounded-lg border text-sm font-medium " +
                    (duree === d ? "bg-primary text-primary-foreground border-primary" : "border-border hover:border-primary")}>
                  {d}m
                </button>
              ))}
            </div>
          </div>
          <div className="mt-5 rounded-xl bg-primary text-white p-4">
            <div className="text-[11px] uppercase tracking-widest text-white/60">Mensualité estimée</div>
            <div className="text-2xl font-bold mt-1">{formatXOF(mens)}</div>
            <div className="text-xs text-white/60 mt-1">TEG 22 % / an · Coût total {formatXOF(mens * duree)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StepDocuments() {
  const docs = [
    { name: "CNI ou Passeport", required: true, ocr: true, status: "uploaded", file: "cni_recto.jpg" },
    { name: "Justificatif de domicile (< 3 mois)", required: true, ocr: false, status: "uploaded", file: "facture_seb.pdf" },
    { name: "3 derniers bulletins de salaire", required: true, ocr: true, status: "processing" },
    { name: "Relevé bancaire 6 derniers mois", required: true, ocr: true, status: "pending" },
    { name: "Carte grise (si véhicule occasion)", required: false, ocr: true, status: "pending" },
  ];
  return (
    <div>
      <h2 className="text-2xl font-bold">Documents justificatifs</h2>
      <p className="text-sm text-muted-foreground mt-1">Glissez-déposez vos documents. L'OCR extrait automatiquement les données.</p>

      <div className="mt-6 space-y-3">
        {docs.map(d => (
          <div key={d.name} className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card">
            <div className="h-12 w-12 rounded-lg bg-secondary grid place-items-center shrink-0">
              <FileText className="h-5 w-5 text-muted-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-medium">{d.name}</span>
                {d.required && <span className="text-[10px] px-1.5 py-0.5 rounded bg-destructive/10 text-destructive uppercase tracking-wider">requis</span>}
                {d.ocr && <span className="text-[10px] px-1.5 py-0.5 rounded bg-accent/10 text-accent uppercase tracking-wider">ocr</span>}
              </div>
              {d.file && <div className="text-xs text-muted-foreground mt-0.5">{d.file}</div>}
              {d.status === "processing" && (
                <div className="text-xs text-warning flex items-center gap-1.5 mt-0.5">
                  <Loader2 className="h-3 w-3 animate-spin" /> Analyse OCR en cours…
                </div>
              )}
            </div>
            <div>
              {d.status === "uploaded" && (
                <span className="text-xs px-2.5 py-1 rounded-full bg-success/15 text-success flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3" /> Validé
                </span>
              )}
              {d.status === "pending" && (
                <Button size="sm" variant="outline">
                  <Upload className="h-4 w-4 mr-1.5" /> Téléverser
                </Button>
              )}
              {d.status === "processing" && (
                <Button size="sm" variant="outline" disabled>
                  <Loader2 className="h-4 w-4 mr-1.5 animate-spin" /> En cours
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-5 rounded-xl border border-dashed border-border bg-secondary/40 text-center">
        <Camera className="h-7 w-7 mx-auto text-muted-foreground" />
        <div className="mt-2 text-sm font-medium">Glissez vos fichiers ici</div>
        <div className="text-xs text-muted-foreground">JPG, PNG, PDF — max 10 Mo par fichier</div>
      </div>
    </div>
  );
}

function StepRecap({ montant, duree, mens }: { montant: number; duree: number; mens: number }) {
  return (
    <div>
      <h2 className="text-2xl font-bold">Récapitulatif & signature</h2>
      <p className="text-sm text-muted-foreground mt-1">Vérifiez les informations avant de signer électroniquement.</p>

      <div className="mt-6 grid md:grid-cols-3 gap-4">
        <SummaryCard title="Demandeur" rows={[["Nom", "ADJOVI Jean-Pierre"],["Téléphone","+229 97 12 34 56"],["Profession","Ingénieur"],["Revenus","450 000 FCFA / mois"]]} />
        <SummaryCard title="Véhicule" rows={[["Marque/modèle","Toyota Corolla 2021"],["Kilométrage","45 000 km"],["Vendeur","CFAO Motors Bénin"]]} />
        <SummaryCard title="Financement" rows={[["Montant", formatXOF(montant)],["Durée", `${duree} mois`],["Mensualité", formatXOF(mens)],["TEG", "22 % / an"],["Coût total", formatXOF(mens*duree)]]} highlight />
      </div>

      <div className="mt-6 rounded-xl border border-border p-5 bg-secondary/40">
        <div className="font-semibold">Contrat de location-vente</div>
        <p className="text-sm text-muted-foreground mt-1">
          Je reconnais avoir pris connaissance des conditions générales de financement et accepte le prélèvement
          automatique sur mon compte Mobile Money.
        </p>
        <label className="mt-4 flex items-start gap-2.5 text-sm">
          <Checkbox className="mt-0.5" /> J'accepte les conditions générales et la politique de confidentialité.
        </label>
        <label className="mt-2 flex items-start gap-2.5 text-sm">
          <Checkbox className="mt-0.5" /> J'autorise PCP à consulter mes relevés bancaires et Mobile Money (Open Banking).
        </label>
        <label className="mt-2 flex items-start gap-2.5 text-sm">
          <Checkbox className="mt-0.5" /> J'accepte l'installation du dispositif GPS et le coupe-moteur à distance.
        </label>
      </div>
    </div>
  );
}

function SummaryCard({ title, rows, highlight }: { title: string; rows: [string, string][]; highlight?: boolean }) {
  return (
    <div className={"rounded-xl p-5 border " + (highlight ? "bg-primary text-white border-primary" : "border-border bg-card")}>
      <div className={"text-xs uppercase tracking-widest font-semibold " + (highlight ? "text-gold" : "text-accent")}>{title}</div>
      <dl className="mt-3 space-y-2">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-3 text-sm">
            <dt className={highlight ? "text-white/65" : "text-muted-foreground"}>{k}</dt>
            <dd className={"font-medium text-right " + (highlight ? "text-white" : "")}>{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}
