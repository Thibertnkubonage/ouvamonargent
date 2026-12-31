"use client";

import { useState, useEffect } from "react";
import TotalCard from "@/components/TotalCard";
import AddForm from "@/components/AddForm";
import DepenseCard from "@/components/DepenseCard";
import ResumeCategories from "@/components/ResumeCategories";
import TotalMois from "@/components/TotalMois";

type Depense = {
  id: string;
  titre: string;
  montant: number;
  categorie?: string;
  date: string;
};

export default function Page() {
  const [depenses, setDepenses] = useState<Depense[]>([]);
  const [total, setTotal] = useState(0);
  const [message, setMessage] = useState("");
  const [filtre, setFiltre] = useState("tout");

  async function charger() {
    const res = await fetch("/api/depenses");
    const data = await res.json();
    setDepenses(data.depenses);
    setTotal(data.total);
  }

  useEffect(() => {
    charger();
  }, []);

  async function ajouter(titre: string, montant: number, categorie: string) {
    await fetch("/api/depenses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ titre, montant, categorie }),
    });
    // N°1 : On montre le message
    setMessage("Dépense ajoutée");
    // On efface le message après 2 secondes
    setTimeout(() => setMessage(""), 2000);
    charger();
  }

  async function supprimer(id: string) {
    await fetch("/api/depenses", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    setMessage("Dépense supprimée");
    setTimeout(() => setMessage(""), 2000);
    charger();
  }

  // N°3 : Logique du filtre
  function dateDuJour() {
    return new Date().toISOString().split("T")[0];
  }

  const depensesAujourdhui = depenses.filter((d) => d.date === dateDuJour());
  const totalJour = depensesAujourdhui.reduce((somme, d) => somme + d.montant, 0);
  const dernieresDepenses = depensesAujourdhui.slice(-5).reverse();

  function dateHier() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return d.toISOString().split("T")[0];
  }

  const depensesFiltrees = depenses.filter((d) => {
    if (filtre === "aujourdhui") return d.date === dateDuJour();
    if (filtre === "hier") return d.date === dateHier();
    return true; // "tout" = on montre tout
  });

  return (
    <div style={{ maxWidth: 480, margin: "0 auto", padding: "16px 16px 110px", fontFamily: "Arial" }}>
      <h1 style={{ fontSize: 20, textAlign: "left", color: "#7C3AED", fontWeight: "bold", margin: "8px 0 16px" }}>OuVaMonArgent ?</h1>

      <div style={{ marginTop: 12 }}>
        <TotalCard total={totalJour} nombre={depensesAujourdhui.length} />
        <TotalMois depenses={depenses} />
      </div>

      <AddForm onAjouter={ajouter} />
      <ResumeCategories depenses={depensesFiltrees} />

      {/* N°1 : Le message vert */}
      {message && (
        <div style={{ marginTop: 12, background: "#DCFCE7", color: "#166534", padding: 10, borderRadius: 10, textAlign: "center", fontWeight: 700 }}>
          {message}
        </div>
      )}

      {/* N°3 : Les boutons filtre */}
      <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
        <button onClick={() => setFiltre("tout")} style={{ flex: 1, padding: 10, borderRadius: 10, border: "none", background: filtre === "tout" ? "#7c3aed" : "#E5E7EB", color: filtre === "tout" ? "white" : "black", fontWeight: 700 }}>Tout</button>
        <button onClick={() => setFiltre("aujourdhui")} style={{ flex: 1, padding: 10, borderRadius: 10, border: "none", background: filtre === "aujourdhui" ? "#7c3aed" : "#E5E7EB", color: filtre === "aujourdhui" ? "white" : "black", fontWeight: 700 }}>Aujourd'hui</button>
        <button onClick={() => setFiltre("hier")} style={{ flex: 1, padding: 10, borderRadius: 10, border: "none", background: filtre === "hier" ? "#7c3aed" : "#E5E7EB", color: filtre === "hier" ? "white" : "black", fontWeight: 700 }}>Hier</button>
      </div>

      <div style={{ marginTop: 20 }}>
        {depensesFiltrees.length === 0 && <p style={{ textAlign: "center", color: "#888" }}>Aucune dépense pour ce filtre.</p>}
        {dernieresDepenses.map((d) => (
          <DepenseCard key={d.id} depense={d} onSupprimer={() => supprimer(d.id)} />
        ))}
      </div>
    </div>
  );
}