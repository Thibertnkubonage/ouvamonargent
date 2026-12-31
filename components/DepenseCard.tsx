import CategorieIcone from "@/components/CategorieIcone";

type Depense = {
  id: string;
  titre: string;
  montant: number;
  categorie?: string;
  date: string;
};

type Props = {
  depense: Depense;
  onSupprimer: () => void;
};

export default function DepenseCard({ depense, onSupprimer }: Props) {
  return (
    <div className="depense-card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "white", border: "1px solid #EEE", borderRadius: 10, padding: 12, marginBottom: 8 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 38, height: 38, borderRadius: 10, background: "#F3F4F6", color: "#111827", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <CategorieIcone categorie={depense.categorie} taille={19} />
        </div>
        <div>
          <b>{depense.titre}</b>
          <div style={{ fontSize: 12, color: "#888" }}>{depense.categorie || "Autre"} • {depense.date}</div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <b>{depense.montant} CDF</b>
        <button onClick={onSupprimer} aria-label="Supprimer" style={{ background: "#FEE2E2", color: "#DC2626", border: "none", borderRadius: 8, padding: "6px 8px", cursor: "pointer", display: "flex", alignItems: "center" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 6h18" />
            <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            <path d="M10 11v6" /><path d="M14 11v6" />
          </svg>
        </button>
      </div>
    </div>
  );
}