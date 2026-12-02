"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const questions = [
  {
    id: "clippers",
    question: "Combien de clippeurs tu paies actuellement ?",
    options: ["1 à 5", "6 à 15", "16 à 30", "Plus de 30"],
  },
  {
    id: "time",
    question: "Combien d’heures par semaine tu passes à compter les vues et calculer les paies ?",
    options: ["Moins de 2h", "2 à 5h", "5 à 10h", "Plus de 10h"],
  },
  {
    id: "errors",
    question: "Combien de fois par mois tu découvres qu’un clippeur a mis le mauvais lien ?",
    options: ["Jamais", "1 à 2", "3 à 5", "Presque chaque semaine"],
  },
  {
    id: "views",
    question: "En moyenne, combien de milliers de vues tes clippeurs génèrent par mois ?",
    options: ["Moins de 50k", "50 à 200k", "200 à 500k", "Plus de 500k"],
  },
  {
    id: "cost",
    question: "Combien tu paies au total tes clippeurs par mois (en €) ?",
    options: ["Moins de 500€", "500 à 1500€", "1500 à 3000€", "Plus de 3000€"],
  },
];

export default function Questionnaire() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const router = useRouter();

  const current = questions[step];
  const progress = ((step + 1) / questions.length) * 100;

  const select = (option: string) => {
    const newAnswers = { ...answers, [current.id]: option };
    setAnswers(newAnswers);
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      localStorage.setItem("brigade_answers", JSON.stringify(newAnswers));
      router.push("/calcul");
    }
  };

  return (
    <main className="min-h-screen px-4 py-8 max-w-md mx-auto">
      <div className="h-1 bg-[#1C1C1C] rounded-full mb-8">
        <div
          className="h-1 bg-[#FF4D00] rounded-full transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>
      <h2 className="text-2xl font-bold mb-8">{current.question}</h2>
      <div className="space-y-3">
        {current.options.map((opt) => (
          <button
            key={opt}
            onClick={() => select(opt)}
            className="w-full text-left bg-[#1C1C1C] hover:bg-[#2A2A2A] p-4 rounded-lg font-medium"
          >
            {opt}
          </button>
        ))}
      </div>
    </main>
  );
}