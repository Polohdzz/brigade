import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Brigade — Pilote tes clippeurs payés aux vues",
  description: "Fini les calculs manuels. Suis les vues, les clics et calcule les paies automatiquement. 59€/mois jusqu'à 25 clippeurs.",
  openGraph: {
    title: "Brigade — Pilote tes clippeurs payés aux vues",
    description: "Fini les calculs manuels. Suis les vues, les clics et calcule les paies automatiquement.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="bg-[#0E0E0E] text-[#F4F4F2] font-manrope antialiased min-h-screen flex flex-col">
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}