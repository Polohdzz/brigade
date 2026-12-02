"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Calcul() {
  const [cost, setCost] = useState(0);
  const [time, setTime] = useState(0);

  useEffect(() => {
    const raw = localStorage.getItem("brigade_answers");
    if (!raw) return;
    const a = JSON.parse(raw);

    let monthlyCost = 800;
    if (a.cost?.includes("500 à")) monthlyCost = 1000;
    if (a.cost?.includes("1500")) monthlyCost = 2200;
    if (a.cost?.includes("Plus de")) monthlyCost = 4000;

    let hours = 4;
    if (a.time?.includes("2 à 5")) hours = 3.5;
    if (a.time?.includes("5 à 10")) hours = 7;
    if (a.time?.includes("Plus de")) hours = 12;

    setCost(monthlyCost);
    setTime(hours * 4);
  }, []);

  const saved = Math.round(cost * 0.15 + time * 25);

  return (
    <main className="min-h-screen px-4 py-8 max-w-md mx-auto">
      <h1 className="text-3xl font-bold mb-4">Voilà ce que ta situation te coûte</h1>
      <div className="bg-[#1C1C1C] p-6 rounded-lg mb-6">
        <p className="text-[#8A8A8A]">Temps perdu chaque mois</p>
        <p className="text-4xl font-bold text-[#FF4D00]">{time}h</p>
        <p className="text-sm mt-2">À 25€/h, ça fait {time * 25}€ de temps non facturable.</p>
      </div>
      <div className="bg-[#1C1C1C] p-6 rounded-lg mb-6">
        <p className="text-[#8A8A8A]">Risque d’erreurs + sous-paiement</p>
        <p className="text-4xl font-bold">{cost}€</p>
        <p className="text-sm mt-2">Paiements mal calculés ou liens non vérifiés.</p>
      </div>
      <div className="border border-[#FF4D00] p-6 rounded-lg mb-8">
        <p className="text-[#8A8A8A]">Avec Brigade</p>
        <p className="text-3xl font-bold text-[#FF4D00]">~{saved}€ récupérés / mois</p>
        <p className="text-sm mt-1">Pour 59€. Le reste, c’est du net.</p>
      </div>
      <Link
        href="/apercu"
        className="block w-full bg-[#FF4D00] text-black font-semibold text-center py-4 rounded-lg"
      >
        Voir mon aperçu gratuit
      </Link>
    </main>
  );
}