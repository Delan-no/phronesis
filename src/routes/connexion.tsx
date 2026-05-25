import { createFileRoute, Link } from "@tanstack/react-router";
import { PublicHeader } from "@/components/site/PublicHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

export const Route = createFileRoute("/connexion")({
  head: () => ({ meta: [{ title: "Connexion — PCP" }] }),
  component: Connexion,
});

function Connexion() {
  return (
    <div className="min-h-screen bg-secondary flex flex-col">
      <PublicHeader />
      <main className="flex-1 grid place-items-center p-6">
        <Card className="w-full max-w-md border-0 shadow-soft">
          <CardContent className="p-8">
            <h1 className="text-3xl font-bold">Bon retour 👋</h1>
            <p className="text-sm text-muted-foreground mt-1">Connectez-vous à votre espace client.</p>
            <form className="mt-6 space-y-4">
              <div className="space-y-1.5">
                <Label className="text-xs uppercase tracking-wide text-muted-foreground">Téléphone ou email</Label>
                <Input type="text" placeholder="+229 97 XX XX XX" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs uppercase tracking-wide text-muted-foreground">Mot de passe</Label>
                <Input type="password" placeholder="••••••••" />
              </div>
              <Link to="/dashboard">
                <Button type="button" className="w-full h-11 bg-accent text-accent-foreground hover:bg-accent/90 mt-2">
                  Se connecter
                </Button>
              </Link>
              <div className="flex items-center justify-between text-xs">
                <Link to="/inscription" className="text-accent font-medium">Créer un compte</Link>
                <a href="#" className="text-muted-foreground hover:text-accent">Mot de passe oublié ?</a>
              </div>
            </form>
            <div className="mt-6 pt-6 border-t border-border text-xs text-muted-foreground text-center">
              Accès professionnel : <Link to="/admin" className="text-accent">Back-office</Link> · <Link to="/fleet" className="text-accent">Fleet Monitor</Link> · <Link to="/investisseur" className="text-accent">Investisseur</Link>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
