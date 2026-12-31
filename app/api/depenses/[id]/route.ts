import { NextResponse } from "next/server";
import { lireDepenses, ecrireDepenses } from "@/lib/store";

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const depenses = lireDepenses();
  const index = depenses.findIndex((d) => d.id === id);
  if (index === -1) {
    return NextResponse.json({ erreur: "Non trouve" }, { status: 404 });
  }
  depenses.splice(index, 1);
  ecrireDepenses(depenses);
  return NextResponse.json({ ok: true });
}