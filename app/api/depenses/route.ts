import { NextResponse } from "next/server";
import { lireDepenses, ecrireDepenses } from "@/lib/store";

export async function GET() {
  const depenses = lireDepenses();
  let total = 0;
  for (const d of depenses) total = total + d.montant;
  return NextResponse.json({ depenses, total, nombre: depenses.length });
}

export async function POST(req: Request) {
  const body = await req.json();
  if (!body.titre || !body.montant) {
    return NextResponse.json({ erreur: "Titre et montant requis" }, { status: 400 });
  }
  const depenses = lireDepenses();
  const nouvelleDepense = {
    id: Date.now().toString(),
    titre: body.titre,
    montant: Number(body.montant),
    categorie: body.categorie || "Autre",
    date: new Date().toISOString().split("T")[0],
  };
  depenses.push(nouvelleDepense);
  ecrireDepenses(depenses);
  return NextResponse.json(nouvelleDepense, { status: 201 });
}

export async function DELETE(request: Request) {
  const { id } = await request.json();
  const depenses = lireDepenses();
  const nouvelles = depenses.filter((d: any) => d.id !== id);
  ecrireDepenses(nouvelles);
  return NextResponse.json({ ok: true });
}