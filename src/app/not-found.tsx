import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen px-4 py-16 max-w-md mx-auto text-center">
      <h1 className="text-4xl font-bold mb-4">Page introuvable</h1>
      <p className="mb-6">Ce lien n’existe pas (ou plus).</p>
      <Link href="/" className="bg-[#FF4D00] text-black px-6 py-3 rounded-lg font-semibold">
        Retour à l’accueil
      </Link>
    </main>
  );
}