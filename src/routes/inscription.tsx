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
      <main className="flex-1 relative overflow-hidden">
        {/* Décoratif background gradient for aside */}
        <div className="absolute inset-0 bg-hero-gradient opacity-20 pointer-events-none" />
        <div className="flex-1 flex">
          {/* Aside - visible on lg+ */}
          <aside className="hidden lg:flex lg:flex-col lg:w-1/2 bg-primary/90 backdrop-blur">
            <div className="relative flex-1 flex flex-col p-12 space-y-8">
              <div className="text-xs uppercase tracking-widest text-gold">Pourquoi PCP ?</div>
              <h2 className="mt-2 text-3xl font-bold leading-tight text-white">
                Votre compte, votre crédit, vos paiements — au même endroit.
              </h2>
              <ul className="mt-4 space-y-6 text-white/80">
                {[
                  ["Décision en 72h", "Scoring IA + comité de crédit hebdo."],
                  ["Sans garantie immobilière", "Le véhicule est la garantie unique."],
                  ["100 % sécurisé", "Vos données chiffrées, conforme BCEAO."],
                ].map(([t, d]) => (
                  <li key={t} className="flex gap-4">
                    <CheckCircle2 className="h-6 w-6 text-accent shrink-0" />
                    <div className="space-y-1">
                      <div className="font-semibold">{t}</div>
                      <div className="text-sm">{d}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Form section */}
          <section className="flex-1 flex flex-col items-center justify-center p-6 lg:p-12 lg:w-1/2">
            <Card className="w-full max-w-lg bg-white/90 backdrop-blur border border-white/20 shadow-xl">
              <CardContent className="p-8">
                {step === 1 ? (
                  <>
                    <div className="text-xs uppercase tracking-widest text-accent font-semibold mb-2">
                      Étape 1 / 2
                    </div>
                    <h1 className="mt-2 text-2xl font-bold text-foreground">
                      Créer mon compte
                    </h1>
                    <p className="mt-3 text-sm text-muted-foreground">
                      Renseignez vos coordonnées.
                    </p>

                    <form
                      className="mt-6 space-y-5"
                      onSubmit={(e) => { e.preventDefault(); setStep(2); }}
                    >
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Prénom *">
                          <Input placeholder="Jean-Pierre" required className="w-full" />
                        </Field>
                        <Field label="Nom *">
                          <Input placeholder="ADJOVI" required className="w-full" />
                        </Field>
                        <Field label="Téléphone *">
                          <Input type="tel" placeholder="+229 97 XX XX XX" required className="w-full" />
                        </Field>
                        <Field label="Email">
                          <Input type="email" placeholder="jean@email.com" className="w-full" />
                        </Field>
                        <Field label="Mot de passe *">
                          <Input type="password" placeholder="••••••••" required className="w-full" />
                        </Field>
                      </div>

                      <Button type="submit" className="w-full mt-4 h-12 bg-accent text-accent-foreground hover:bg-accent/90 flex items-center justify-center gap-2">
                        Recevoir mon code OTP <ArrowRight className="h-4 w-4" />
                      </Button>
                      <p className="mt-4 text-xs text-center text-muted-foreground">
                        Déjà inscrit ? <Link to="/connexion" className="text-accent font-medium hover:underline">Se connecter</Link>
                      </p>
                    </form>
                  </>
                ) : (
                  <>
                    <div className="text-xs uppercase tracking-widest text-accent font-semibold mb-2">
                      Étape 2 / 2
                    </div>
                    <h1 className="mt-2 text-2xl font-bold text-foreground">
                      Vérification OTP
                    </h1>
                    <p className="mt-3 text-sm text-muted-foreground">
                      Code à 6 chiffres envoyé par SMS au <b className="text-foreground">+229 97 XX XX XX</b>.
                    </p>

                    <div className="mt-6 flex justify-center">
                      <InputOTP maxLength={6} value={otp} onChange={setOtp} className="w-full max-w-xs">
                        <InputOTPGroup className="space-x-2">
                          {[0,1,2,3,4,5].map(i => <InputOTPSlot key={i} index={i} className="w-10 h-12 text-xl font-mono" />)}
                        </InputOTPGroup>
                      </InputOTP>
                    </div>

                    <Button
                      onClick={() => nav({ to: "/demande" })}
                      className="mt-6 w-full h-12 bg-accent text-accent-foreground hover:bg-accent/90 flex items-center justify-center gap-2"
                      disabled={otp.length < 6}
                    >
                      Valider et continuer <ArrowRight className="h-4 w-4" />
                    </Button>
                    <button
                      type="button"
                      className="mt-4 w-full text-xs text-muted-foreground hover:text-accent"
                    >
                      Renvoyer le code (00:42)
                    </button>
                  </>
                )}
              </CardContent>
            </Card>
          </section>
        </div>
      </main>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</Label>
      {children}
    </div>
  );
}