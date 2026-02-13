"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { questions } from "@/data/questions";
import QuestionCard from "@/components/QuestionCard";

export default function MyQuestionsPage() {
  const [answers, setAnswers] = useState<number[]>([]);
  const router = useRouter();

  const handleAnswer = (questionId: number, optionIndex: number) => {
    const updated = [...answers];
    updated[questionId] = optionIndex;
    setAnswers(updated);
  };

  const handleSubmit = () => {
    const encoded = encodeURIComponent(JSON.stringify(answers));
    router.push(`/friend?answers=${encoded}`);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-100 to-gray-200 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-blue-900 mb-10">
          Your's Turn
        </h1>

        <div className="sticky top-16 z-40  backdrop-blur-sm border-b border-gray-200 shadow-sm py-4 px-6 md:px-8 lg:px-12 mb-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between text-sm font-medium text-blue-800 mb-2">
              <span>Progress</span>
              <span>{answers.filter(a => a !== undefined).length}/{questions.length}</span>
            </div>
            <div className="w-full bg-blue-200 rounded-full h-3">
              <div
                className="bg-linear-to-r from-blue-700 to-teal-600 h-3 rounded-full transition-all duration-300"
                style={{
                  width: `${(answers.filter(a => a !== undefined).length / questions.length) * 100}%`,
                }}
              />
            </div>
          </div>
        </div>

        {questions.map((q) => (
          <QuestionCard
            key={q.id}
            question={q}
            selected={answers[q.id]}
            onSelect={(optionIndex) => handleAnswer(q.id, optionIndex)}
          />
        ))}

        <button
          onClick={handleSubmit}
          disabled={answers.length !== questions.length}
          className={`w-full py-4 rounded-xl text-lg font-semibold shadow-lg mt-4 transition-all ${answers.length === questions.length
            ? "bg-linear-to-r from-blue-700 to-teal-600 text-white hover:opacity-90 cursor-pointer"
            : "bg-gray-400 text-gray-200 cursor-not-allowed"
            }`}
        >
          Submit
        </button>
      </div>
    </div>
  );
}
