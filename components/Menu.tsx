"use client";

import { IconeAccueil, IconeHistorique, IconeStats, IconeBudget } from "./Icones";
import Link from "next/link";
import { usePathname } from "next/navigation";

const entrees = [
  { href: "/", label: "Accueil", icone: <IconeAccueil /> },
  { href: "/historique", label: "Historique", icone: <IconeHistorique /> },
  { href: "/stats", label: "Stats", icone: <IconeStats /> },
  { href: "/budget", label: "Budget", icone: <IconeBudget /> },
];

export default function Menu() {
  const pathname = usePathname();

  return (
    <nav className="menu">
      {entrees.map((entree) => {
        const actif =
          entree.href === "/"
            ? pathname === "/"
            : pathname.startsWith(entree.href);

        return (
          <Link
            key={entree.href}
            href={entree.href}
            className={actif ? "menu-item actif" : "menu-item"}
          >
            <span className="menu-icone">{entree.icone}</span>
            <span>{entree.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}