import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-16 py-8 border-t border-[#1C1C1C] text-xs text-[#8A8A8A] text-center space-x-4">
      <Link href="/mentions">Mentions</Link>
      <Link href="/cgv">CGV</Link>
      <Link href="/confidentialite">Confidentialité</Link>
    </footer>
  );
}