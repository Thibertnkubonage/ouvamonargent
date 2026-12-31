import CategorieIcone from "@/components/CategorieIcone";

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

const CATEGORIES = ["Nourriture", "Transport", "Maison", "Santé", "Autre"];

export default function ResumeCategories({ depenses }: Props) {
  const totalGeneral = depenses.reduce((somme, d) => somme + d.montant, 0);

  if (totalGeneral === 0) return null;

  const totaux = CATEGORIES.map((nom) => {
    const total = depenses
      .filter((d) => (d.categorie || "Autre") === nom)
      .reduce((somme, d) => somme + d.montant, 0);
    return { nom, total };
  }).filter((c) => c.total > 0).sort((a, b) => b.total - a.total);

  return (
    <div style={{ background: "white", border: "1px solid #EEE", borderRadius: 12, padding: 16, marginTop: 16 }}>
      <b style={{ fontSize: 15 }}>Résumé par catégorie</b>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 12 }}>
        {totaux.map((cat) => {
          const pourcentage = Math.round((cat.total / totalGeneral) * 100);
          return (
            <div key={cat.nom}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13, marginBottom: 4 }}>
                <span style={{ display: "flex", alignItems: "center", gap: 6, fontWeight: 700 }}>
                  <CategorieIcone categorie={cat.nom} taille={16} />
                  {cat.nom}
                </span>
                <span>{cat.total} CDF • {pourcentage}%</span>
              </div>
              <div style={{ height: 8, background: "#ede9fe", borderRadius: 99, overflow: "hidden" }}>
                <div style={{ height: "100%", width: pourcentage + "%", background: "#7c3aed", borderRadius: 99 }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}