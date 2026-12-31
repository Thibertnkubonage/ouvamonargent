"use client";

import { useState } from "react";
import CategorieIcone from "@/components/CategorieIcone";

type Props = {
  onAjouter: (titre: string, montant: number, categorie: string) => void;
};

const CATEGORIES = ["Nourriture", "Transport", "Maison", "Santé", "Autre"];

export default function AddForm({ onAjouter }: Props) {
  const [titre, setTitre] = useState("");
  const [montant, setMontant] = useState("");
  const [categorie, setCategorie] = useState("Nourriture");

  function valider() {
    if (!titre || !montant) {
      alert("Remplis titre + montant");
      return;
    }
    onAjouter(titre, Number(montant), categorie);
    setTitre("");
    setMontant("");
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 16 }}>
      <input
        value={titre}
        onChange={(e) => setTitre(e.target.value)}
        placeholder="Ex: Pain, Transport..."
        style={{ padding: 12, borderRadius: 10, border: "1px solid #CCC", fontSize: 16 }}
      />
      <input
        value={montant}
        onChange={(e) => setMontant(e.target.value.replace(/\D/g, ""))}
        placeholder="Montant en CDF"
        type="number"
        style={{ padding: 12, borderRadius: 10, border: "1px solid #CCC", fontSize: 16 }}
      />

      <div style={{ display: "flex", gap: 6 }}>
        {CATEGORIES.map((nom) => {
          const actif = categorie === nom;
          return (
            <button
              key={nom}
              type="button"
              onClick={() => setCategorie(nom)}
              className={actif ? "categorie-btn actif" : "categorie-btn"}
              style={{
                flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
                padding: "10px 2px", borderRadius: 10, cursor: "pointer",
                fontSize: 11, fontWeight: 700,
              }}
            >
              <CategorieIcone categorie={nom} taille={20} />
              {nom}
            </button>
          );
        })}
      </div>

      <button
        onClick={valider}
        style={{ padding: 12, borderRadius: 10, border: "none", background: "#7c3aed", color: "white", fontSize: 16, fontWeight: 700 }}
      >
        Ajouter une dépense
      </button>
    </div>
  );
}