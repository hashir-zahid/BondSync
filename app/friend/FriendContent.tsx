"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";
import { questions } from "@/data/questions";
import QuestionCard from "@/components/QuestionCard";

export default function FriendContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [friendAnswers, setFriendAnswers] = useState<number[]>([]);

  const originalAnswers = JSON.parse(
    decodeURIComponent(searchParams.get("answers") || "[]")
  );

  const handleSelect = (questionId: number, optionIndex: number) => {
    const updated = [...friendAnswers];
    updated[questionId] = optionIndex;
    setFriendAnswers(updated);
  };

  const handleSubmit = () => {
    const encodedOriginal = encodeURIComponent(
      JSON.stringify(originalAnswers)
    );
    const encodedFriend = encodeURIComponent(
      JSON.stringify(friendAnswers)
    );

    router.push(
      `/result?user=${encodedOriginal}&friend=${encodedFriend}`
    );
  };

  const answeredCount = friendAnswers.filter(
    (a) => a !== undefined
  ).length;

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-100 to-emerald-200 py-12 px-4">
      <div className="max-w-3xl mx-auto">

        <h1 className="text-4xl font-bold text-center text-emerald-800 mb-4">
          Your Friend’s Turn 💙
        </h1>

        <p className="text-center text-gray-700 mb-8">
          Answer all questions honestly and see your bond score!
        </p>

        <div className="sticky top-16 z-40 backdrop-blur-sm border-b border-emerald-200 shadow-sm py-4 px-6 md:px-8 lg:px-12 mb-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between text-sm font-medium text-emerald-700 mb-2">
              <span>Progress</span>
              <span>{answeredCount}/{questions.length}</span>
            </div>
            <div className="w-full bg-emerald-200 rounded-full h-3">
              <div
                className="bg-emerald-600 h-3 rounded-full transition-all duration-300"
                style={{
                  width: `${(answeredCount / questions.length) * 100}%`,
                }}
              />
            </div>
          </div>
        </div>

        {questions.map((q) => (
          <QuestionCard
            key={q.id}
            question={q}
            selected={friendAnswers[q.id]}
            onSelect={(optionIndex) =>
              handleSelect(q.id, optionIndex)
            }
          />
        ))}

        <button
          onClick={handleSubmit}
          disabled={answeredCount !== questions.length}
          className={`w-full py-4 rounded-xl text-lg font-semibold shadow-lg mt-6 transition-all
            ${answeredCount === questions.length
              ? "bg-linear-to-r from-emerald-600 to-blue-600 text-white hover:opacity-90 cursor-pointer"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
        >
          See Result 🔥
        </button>
      </div>
    </div>
  );
}