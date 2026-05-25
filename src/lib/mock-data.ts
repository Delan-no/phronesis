export type DossierStatut =
  | "Nouveau"
  | "En analyse"
  | "Validé auto"
  | "Comité"
  | "Approuvé"
  | "Rejeté"
  | "En cours"
  | "En retard";

export type Dossier = {
  id: string;
  client: string;
  telephone: string;
  vehicule: string;
  montant: number;
  duree: number;
  mensualite: number;
  score: number;
  statut: DossierStatut;
  dateDepot: string;
  prochaineEcheance?: string;
  joursRetard?: number;
};

export const dossiers: Dossier[] = [
  { id: "DOS-2025-0142", client: "Jean-Pierre ADJOVI", telephone: "+229 97 12 34 56", vehicule: "Toyota Corolla 2021", montant: 8500000, duree: 48, mensualite: 270500, score: 742, statut: "Approuvé", dateDepot: "2025-01-08", prochaineEcheance: "2025-02-05" },
  { id: "DOS-2025-0143", client: "Marie HOUNKPATIN", telephone: "+229 96 22 11 03", vehicule: "Hyundai i10 2022", montant: 5200000, duree: 36, mensualite: 198400, score: 689, statut: "En analyse", dateDepot: "2025-01-12" },
  { id: "DOS-2025-0144", client: "Koffi DOSSOU", telephone: "+229 95 44 88 21", vehicule: "Suzuki Swift 2020", montant: 4800000, duree: 36, mensualite: 183100, score: 612, statut: "Comité", dateDepot: "2025-01-13" },
  { id: "DOS-2025-0145", client: "Akouavi GBÊTO", telephone: "+229 97 09 76 12", vehicule: "Kia Picanto 2023", montant: 6100000, duree: 48, mensualite: 194100, score: 718, statut: "Validé auto", dateDepot: "2025-01-14" },
  { id: "DOS-2025-0146", client: "Rodrigue HOUESSOU", telephone: "+229 96 33 21 88", vehicule: "Toyota Yaris 2019", montant: 4200000, duree: 36, mensualite: 160200, score: 558, statut: "Rejeté", dateDepot: "2025-01-10" },
  { id: "DOS-2025-0102", client: "Sylvain AHOUANSOU", telephone: "+229 94 12 67 30", vehicule: "Renault Clio 2020", montant: 5500000, duree: 48, mensualite: 175200, score: 705, statut: "En cours", dateDepot: "2024-09-04", prochaineEcheance: "2025-02-04" },
  { id: "DOS-2025-0089", client: "Patricia ZINSOU", telephone: "+229 97 88 55 14", vehicule: "Toyota Vitz 2018", montant: 3600000, duree: 36, mensualite: 137600, score: 631, statut: "En retard", dateDepot: "2024-07-15", prochaineEcheance: "2025-01-04", joursRetard: 18 },
];

export type Vehicule = {
  id: string;
  immat: string;
  client: string;
  modele: string;
  position: { lat: number; lon: number; lieu: string };
  statut: "normal" | "alerte" | "coupe";
  vitesse: number;
  moteur: boolean;
  derniereMaj: string;
};

export const vehicules: Vehicule[] = [
  { id: "VH-001", immat: "AB 1234 CD", client: "Jean-Pierre ADJOVI", modele: "Toyota Corolla 2021", position: { lat: 6.3556, lon: 2.4380, lieu: "Cotonou - Akpakpa" }, statut: "normal", vitesse: 42, moteur: true, derniereMaj: "14:32" },
  { id: "VH-002", immat: "AB 8821 EF", client: "Akouavi GBÊTO", modele: "Kia Picanto 2023", position: { lat: 6.3700, lon: 2.4100, lieu: "Cotonou - Ganhi" }, statut: "normal", vitesse: 0, moteur: true, derniereMaj: "14:30" },
  { id: "VH-003", immat: "AB 4412 GH", client: "Sylvain AHOUANSOU", modele: "Renault Clio 2020", position: { lat: 6.4490, lon: 2.3560, lieu: "Abomey-Calavi" }, statut: "normal", vitesse: 65, moteur: true, derniereMaj: "14:33" },
  { id: "VH-004", immat: "AB 5577 IJ", client: "Marc AGOSSOU", modele: "Hyundai Accent 2019", position: { lat: 6.4960, lon: 2.6050, lieu: "Porto-Novo" }, statut: "alerte", vitesse: 38, moteur: true, derniereMaj: "14:28" },
  { id: "VH-005", immat: "AB 7702 KL", client: "Patricia ZINSOU", modele: "Toyota Vitz 2018", position: { lat: 6.3400, lon: 2.4280, lieu: "Cotonou - Sainte-Rita" }, statut: "coupe", vitesse: 0, moteur: false, derniereMaj: "13:45" },
  { id: "VH-006", immat: "AB 3309 MN", client: "Daniel TOSSOU", modele: "Suzuki Alto 2022", position: { lat: 6.3800, lon: 2.4500, lieu: "Cotonou - Cadjehoun" }, statut: "normal", vitesse: 28, moteur: true, derniereMaj: "14:35" },
];

export const statutBadge = (s: DossierStatut) => {
  switch (s) {
    case "Nouveau": return "bg-muted text-muted-foreground";
    case "En analyse": return "bg-warning/15 text-warning";
    case "Validé auto":
    case "Approuvé": return "bg-success/15 text-success";
    case "Comité": return "bg-gold/20 text-gold";
    case "Rejeté": return "bg-destructive/15 text-destructive";
    case "En cours": return "bg-accent/15 text-accent";
    case "En retard": return "bg-destructive/15 text-destructive";
  }
};
