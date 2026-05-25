import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { PublicHeader } from "@/components/site/PublicHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { CheckCircle2, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/inscription")({
  head: () => ({ meta: [{ title: "Créer mon compte — PCP" }] }),
  component: Inscription,
});

function Inscription() {
  const [step, setStep] = useState<1 | 2>(1);
  const [otp, setOtp] = useState("");
  const nav = useNavigate();

  return (
    <div className="min-h-screen bg-secondary flex flex-col">
      <PublicHeader />
      <main className="flex-1 grid lg:grid-cols-2 gap-0">
        <aside className="hidden lg:block bg-primary text-white p-12 relative">
          <div className="absolute inset-0 bg-hero-gradient opacity-90" />
          <div className="relative max-w-md">
            <div className="text-xs uppercase tracking-widest text-gold">Pourquoi PCP ?</div>
            <h2 className="mt-3 text-4xl font-bold leading-tight">Votre compte, votre crédit, vos paiements — au même endroit.</h2>
            <ul className="mt-10 space-y-5">
              {[
                ["Décision en 72h", "Scoring IA + comité de crédit hebdo."],
                ["Sans garantie immobilière", "Le véhicule est la garantie unique."],
                ["100 % sécurisé", "Vos données chiffrées, conforme BCEAO."],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-3">
                  <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold">{t}</div>
                    <div className="text-sm text-white/65">{d}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <section className="p-6 md:p-12 flex items-center justify-center">
          <Card className="w-full max-w-md border-0 shadow-soft">
            <CardContent className="p-8">
              {step === 1 ? (
                <>
                  <div className="text-xs uppercase tracking-widest text-accent font-semibold">Étape 1 / 2</div>
                  <h1 className="mt-1 text-3xl font-bold">Créer mon compte</h1>
                  <p className="text-sm text-muted-foreground mt-1">Renseignez vos coordonnées.</p>

                  <form
                    className="mt-6 space-y-4"
                    onSubmit={(e) => { e.preventDefault(); setStep(2); }}
                  >
                    <div className="grid grid-cols-2 gap-3">
                      <Field label="Prénom *"><Input placeholder="Jean-Pierre" required /></Field>
                      <Field label="Nom *"><Input placeholder="ADJOVI" required /></Field>
                    </div>
                    <Field label="Téléphone *">
                      <Input type="tel" placeholder="+229 97 XX XX XX" required />
                    </Field>
                    <Field label="Email">
                      <Input type="email" placeholder="jean@email.com" />
                    </Field>
                    <Field label="Mot de passe *">
                      <Input type="password" placeholder="••••••••" required />
                    </Field>

                    <Button type="submit" className="w-full h-11 bg-accent text-accent-foreground hover:bg-accent/90">
                      Recevoir mon code OTP <ArrowRight className="ml-1.5 h-4 w-4" />
                    </Button>
                    <p className="text-xs text-center text-muted-foreground">
                      Déjà inscrit ? <Link to="/connexion" className="text-accent font-medium">Se connecter</Link>
                    </p>
                  </form>
                </>
              ) : (
                <>
                  <div className="text-xs uppercase tracking-widest text-accent font-semibold">Étape 2 / 2</div>
                  <h1 className="mt-1 text-3xl font-bold">Vérification OTP</h1>
                  <p className="text-sm text-muted-foreground mt-1">Code à 6 chiffres envoyé par SMS au <b>+229 97 XX XX XX</b>.</p>

                  <div className="mt-8 flex justify-center">
                    <InputOTP maxLength={6} value={otp} onChange={setOtp}>
                      <InputOTPGroup>
                        {[0,1,2,3,4,5].map(i => <InputOTPSlot key={i} index={i} />)}
                      </InputOTPGroup>
                    </InputOTP>
                  </div>

                  <Button
                    onClick={() => nav({ to: "/demande" })}
                    className="mt-8 w-full h-11 bg-accent text-accent-foreground hover:bg-accent/90"
                    disabled={otp.length < 6}
                  >
                    Valider et continuer
                  </Button>
                  <button
                    type="button"
                    className="mt-3 w-full text-xs text-muted-foreground hover:text-accent"
                  >
                    Renvoyer le code (00:42)
                  </button>
                </>
              )}
            </CardContent>
          </Card>
        </section>
      </main>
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
