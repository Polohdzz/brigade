"use client";

export default function Paywall() {
  const handleCheckout = async () => {
    const res = await fetch("/api/checkout", { method: "POST" });
    const data = await res.json();
    if (data.url) {
      window.location.href = data.url;
    }
  };

  return (
    <main className="min-h-screen px-4 py-8 max-w-md mx-auto">
      <h1 className="text-3xl font-bold mb-2">Voilà ton plan, prêt.</h1>
      <p className="text-[#8A8A8A] mb-6">
        Tu as déjà le calcul. Tu paies pour le garder et automatiser le reste.
      </p>

      <div className="bg-[#1C1C1C] p-5 rounded-lg mb-6">
        <p className="text-sm text-[#8A8A8A]">Ce que ça te rapporte</p>
        <p className="text-2xl font-bold text-[#FF4D00]">~1200€ / mois récupérés</p>
        <p className="text-sm mt-1">contre 59€. Moins de 2€ par jour.</p>
      </div>

      <div className="border-2 border-[#FF4D00] p-5 rounded-lg mb-4">
        <p className="font-bold text-lg">Brigade</p>
        <p className="text-3xl font-bold">59€<span className="text-lg font-normal">/mois</span></p>
        <p className="text-sm text-[#8A8A8A]">≈ 1,97€ / jour • jusqu’à 25 clippeurs</p>
      </div>

      <div className="bg-[#1C1C1C] p-4 rounded-lg mb-6 text-sm">
        <p className="font-semibold">Satisfait ou remboursé 14 jours</p>
        <p>Si ça ne te fait pas gagner du temps, on te rembourse sous 7 jours. Sans question.</p>
      </div>

      <p className="text-xs text-center mb-4">Sans engagement, résiliable à tout moment</p>

      <button
        onClick={handleCheckout}
        className="w-full bg-[#FF4D00] text-black font-semibold py-4 rounded-lg text-lg mb-8"
      >
        Payer 59€ / mois
      </button>

      <div className="space-y-4 text-sm">
        <div>
          <p className="font-semibold">Ça marche pour mon nombre de clippeurs ?</p>
          <p className="text-[#8A8A8A]">Oui, jusqu’à 25. Au-delà, contacte-nous.</p>
        </div>
        <div>
          <p className="font-semibold">Combien de temps ça me prend ?</p>
          <p className="text-[#8A8A8A]">15 min pour tout configurer. Ensuite c’est automatique.</p>
        </div>
        <div>
          <p className="font-semibold">Si je veux arrêter ?</p>
          <p className="text-[#8A8A8A]">Un clic dans les réglages. Pas de frais.</p>
        </div>
        <div>
          <p className="font-semibold">À quoi sert exactement ce que je paie ?</p>
          <p className="text-[#8A8A8A]">Liens de suivi, relevé vues/clics, calcul de paie, dashboard.</p>
        </div>
      </div>
    </main>
  );
}
