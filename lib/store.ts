import fs from "fs";
import path from "path";

export type Depense = {
  id: string;
  titre: string;
  montant: number;
  date: string;
};

const fichier = path.join(process.cwd(), "data", "depenses.json");

// Lire le fichier
export function lireDepenses(): Depense[] {
  try {
    const texte = fs.readFileSync(fichier, "utf-8");
    return JSON.parse(texte);
  } catch {
    return [];
  }
}

// Écrire dans le fichier
export function ecrireDepenses(depenses: Depense[]) {
  fs.writeFileSync(fichier, JSON.stringify(depenses, null, 2));
}