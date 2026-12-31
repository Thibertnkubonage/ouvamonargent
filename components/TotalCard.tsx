// Si total > 1 000 000, on passe en rouge clair, sinon on reste gris clair
type Props = {
  total: number;
  nombre: number;
};

export default function TotalCard({ total, nombre }: Props) {
  // Si total > 100 000, on passe en rouge, sinon on reste noir
  const depasse = total > 1000000;
  

  return (    
    <div className={depasse ? "carte-jour alerte" : "carte-jour"}>
      <div style={{ fontSize: 13, opacity: 0.7 }}>Total du jour</div>
      <div style={{ fontSize: 32, fontWeight: 800 }}>{total} CDF</div>
      <div style={{ fontSize: 12, opacity: 0.7 }}>{nombre} dépense(s)</div>
      {depasse && <div style={{ marginTop: 8, fontSize: 13, fontWeight: 700 }}>Tu as dépassé 1 000 000 CDF !</div>}
    </div>
  );
}