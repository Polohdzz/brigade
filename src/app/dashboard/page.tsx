"use client";

export default function Dashboard() {
  return (
    <main className="min-h-screen px-4 py-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Tableau de bord</h1>
      <div className="bg-[#1C1C1C] p-8 rounded-lg text-center">
        <p className="text-lg mb-2">Aucun clippeur pour le moment</p>
        <p className="text-[#8A8A8A] mb-6">Ajoute ton premier clippeur et génère son lien de suivi.</p>
        <button className="bg-[#FF4D00] text-black px-6 py-3 rounded-lg font-semibold">
          Ajouter un clippeur
        </button>
      </div>
    </main>
  );
}