import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen px-4 py-8 max-w-md mx-auto">
      <h1 className="text-4xl font-bold leading-tight mb-4">
        Tes clippeurs te coûtent plus qu’ils ne te rapportent.
      </h1>
      <p className="text-lg text-[#8A8A8A] mb-6">
        Compter les vues de 15 comptes, vérifier les liens, calculer les paies à la main… tu y passes 6h par semaine. Et tu finis par arrêter.
      </p>
      <div className="space-y-3 mb-8">
        <div className="bg-[#1C1C1C] p-4 rounded-lg">
          <p className="font-semibold">Lien de suivi unique</p>
          <p className="text-sm text-[#8A8A8A]">Un lien par clippeur, à coller en bio. Tu vois les clics en temps réel.</p>
        </div>
        <div className="bg-[#1C1C1C] p-4 rounded-lg">
          <p className="font-semibold">Vues + clics automatiques</p>
          <p className="text-sm text-[#8A8A8A]">Ils déclarent, toi tu vérifies. Plus de tableur.</p>
        </div>
        <div className="bg-[#1C1C1C] p-4 rounded-lg">
          <p className="font-semibold">Paie calculée en 1 clic</p>
          <p className="text-sm text-[#8A8A8A]">Au millier de vues, avec plafond. Prêt à payer.</p>
        </div>
      </div>
      <Link
        href="/questionnaire"
        className="block w-full bg-[#FF4D00] text-black font-semibold text-center py-4 rounded-lg text-lg"
      >
        Commencer
      </Link>
      <p className="text-xs text-[#8A8A8A] text-center mt-4">
        Gratuit pour voir ce que ça te rapporte. Sans engagement.
      </p>
    </main>
  );
}