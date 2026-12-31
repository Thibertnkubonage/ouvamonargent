"use client";

import { useEffect, useState } from "react";

type Depense = {
  id: string;
  titre: string;
  montant: number;
  categorie?: string;
  date: string;
};

type Props = {
  depenses: Depense[];
};

function formaterMois(date: Date) {
  const annee = date.getFullYear();
  const mois = String(date.getMonth() + 1).padStart(2, "0");
  return annee + "-" + mois;
}

export default function TotalMois({ depenses }: Props) {
  const [maintenant, setMaintenant] = useState<Date | null>(null);

  useEffect(() => {
    setMaintenant(new Date());
  }, []);

  if (!maintenant) {
    return <div className="carte-mois" style={{ height: 110 }} />;
  }

  const moisActuel = formaterMois(maintenant);
  const jourActuel = maintenant.getDate();

  const dateMoisPasse = new Date(maintenant.getFullYear(), maintenant.getMonth() - 1, 1);
  const moisPasse = formaterMois(dateMoisPasse);

  const depensesDuMois = depenses.filter((d) => d.date.slice(0, 7) === moisActuel);
  const totalMois = depensesDuMois.reduce((somme, d) => somme + d.montant, 0);

  const totalMoisPasse = depenses
    .filter((d) => d.date.slice(0, 7) === moisPasse)
    .reduce((somme, d) => somme + d.montant, 0);

  const moyenneParJour = Math.round(totalMois / jourActuel);
  const nomDuMois = maintenant.toLocaleDateString("fr-FR", { month: "long", year: "numeric" });
  const nomMoisPasse = dateMoisPasse.toLocaleDateString("fr-FR", { month: "long" });

  const difference = totalMois - totalMoisPasse;
  const pourcentage = totalMoisPasse > 0 ? Math.round((difference / totalMoisPasse) * 100) : null;
  const enHausse = difference > 0;

  return (
    <div className="carte-mois">
      <div style={{ fontSize: 13, opacity: 0.7, textTransform: "capitalize" }}>
        Total de {nomDuMois}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4 }}>
        <div style={{ fontSize: 28, fontWeight: 800 }}>{totalMois} CDF</div>
        {pourcentage !== null && (
          <div style={{
            display: "flex", alignItems: "center", gap: 4,
            background: enHausse ? "#FEE2E2" : "#DCFCE7",
            color: enHausse ? "#B91C1C" : "#15803D",
            padding: "4px 8px", borderRadius: 99, fontSize: 13, fontWeight: 700
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform: enHausse ? "none" : "rotate(180deg)" }}>
              <path d="m5 12 7-7 7 7" />
              <path d="M12 19V5" />
            </svg>
            {enHausse ? "+" : ""}{pourcentage}%
          </div>
        )}
      </div>
      <div style={{ fontSize: 13, opacity: 0.85, marginTop: 6 }}>
        {totalMoisPasse > 0
          ? "vs " + totalMoisPasse + " CDF en " + nomMoisPasse
          : "Aucune dépense en " + nomMoisPasse + " pour comparer"}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, opacity: 0.85, marginTop: 8 }}>
        <span>{depensesDuMois.length} dépense{depensesDuMois.length > 1 ? "s" : ""} ce mois</span>
        <span>{moyenneParJour} CDF / jour en moyenne</span>
      </div>
    </div>
  );
}