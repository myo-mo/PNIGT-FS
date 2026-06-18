export type Corps = "FAC" | "GEN" | "POL" | "EAF" | "PRC"

export type StatutAgent = "ACTIF" | "CONGE" | "SUSPENDU" | "RETRAITE"

export type Role = "DRH" | "COMMANDANT" | "DIRECTEUR" | "MINISTRE" | "AGENT" | "AUDITEUR"

export type StatutWorkflow = "SOUMIS" | "VALIDE_CHEF" | "VALIDE_DRH" | "VALIDE_DIRECTION" | "VALIDE_MINISTRE" | "REJETE"

export type CategorieSignalement = "RACKET" | "CORRUPTION" | "ABUS_AUTORITE" | "VIOLENCE" | "FAVORITISME" | "AUTRE"

export type StatutSignalement = "RECU" | "EN_ENQUETE" | "CLOTURE"

export const CORPS_COLORS: Record<Corps, string> = {
  FAC: "#1B4332",
  GEN: "#003087",
  POL: "#1A1A2E",
  EAF: "#2D6A4F",
  PRC: "#C1121F",
}

export const CORPS_LABELS: Record<Corps, string> = {
  FAC: "Forces Armees de Cote dIvoire",
  GEN: "Gendarmerie Nationale",
  POL: "Police Nationale",
  EAF: "Eaux et Forets",
  PRC: "Protection Civile",
}

export interface Agent {
  id: string;
  matricule: string;
  nom: string;
  prenoms: string;
  dateNaissance: string;
  corps: Corps;
  grade: string;
  unite: string;
  statut: StatutAgent;
  dateRecrutement: string;
  photoUrl?: string;
  salaireNet?: number;
  formationsSuivies?: string[];
  discipline?: string[];
}

export interface Commentaire {
  etape: string
  auteur: string
  texte: string
  date: string
}

export interface Mutation {
  id: string
  agentId: string
  agentNom: string
  agentMatricule: string
  uniteDepart: string
  uniteArrivee: string
  motif: string
  statut: StatutWorkflow
  dateDemande: string
  commentaires: Commentaire[]
}

export interface Signalement {
  id: string
  numeroSuivi: string
  categorie: CategorieSignalement
  description: string
  lieu?: string
  statut: StatutSignalement
  dateCreation: string
}

export interface User {
  matricule: string;
  nom: string;
  prenoms?: string;
  role: Role;
  corps?: Corps;
  agentId?: string;
}
