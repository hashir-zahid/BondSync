"use client";

import { useSearchParams } from "next/navigation";
import { questions } from "@/data/questions";

export default function ResultContent() {
  const searchParams = useSearchParams();

  const userAnswers = JSON.parse(
    decodeURIComponent(searchParams.get("user") || "[]")
  );

  const friendAnswers = JSON.parse(
    decodeURIComponent(searchParams.get("friend") || "[]")
  );

  let matchCount = 0;

  userAnswers.forEach((ans: number, index: number) => {
    if (ans === friendAnswers[index]) {
      matchCount++;
    }
  });

  const percentage = (matchCount / questions.length) * 100;

  const getBondLevel = () => {
    if (percentage >= 90) return "Soul Sync 💫";
    if (percentage >= 70) return "Bestie Level 🔥";
    if (percentage >= 50) return "Good Vibes 🙂";
    return "Needs More Memories 😅";
  };

  return (
    <div className="text-center border border-blue-100 p-8 bg-white rounded-2xl shadow-2xl max-w-md mx-auto my-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">Result</h1>
      <h2 className="text-5xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-purple-600 to-pink-600 mb-3">
        {percentage}% Match
      </h2>
      <h3 className="text-xl font-semibold text-purple-700">
        {getBondLevel()}
      </h3>
    </div>
  );
}