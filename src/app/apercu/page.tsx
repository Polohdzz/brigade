"use client";

import Link from "next/link";

export default function Apercu() {
  return (
    <main className="min-h-screen px-4 py-8 max-w-md mx-auto">
      <h1 className="text-3xl font-bold mb-2">Ton premier calcul est prêt</h1>
      <p className="text-[#8A8A8A] mb-6">Basé sur tes réponses. Voici ce que Brigade ferait pour toi.</p>

      <div className="bg-[#1C1C1C] p-5 rounded-lg mb-4">
        <p className="text-sm text-[#8A8A8A]">Exemple clippeur — @lucas</p>
        <p className="text-2xl font-bold">142k vues → 284€</p>
        <p className="text-sm">Plafond respecté. Lien vérifié. Prêt à payer.</p>
      </div>

      <div className="bg-[#1C1C1C] p-5 rounded-lg mb-6 opacity-60">
        <p className="text-sm">Dashboard complet</p>
        <p className="font-semibold">Qui rapporte • Qui ne publie plus</p>
        <p className="text-xs text-[#8A8A8A] mt-1">Verrouillé — débloque avec l’abonnement</p>
      </div>

      <Link
        href="/paywall"
        className="block w-full bg-[#FF4D00] text-black font-semibold text-center py-4 rounded-lg"
      >
        Débloquer tout ça
      </Link>
    </main>
  );
}