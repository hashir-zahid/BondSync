"use client";

import type { Question } from "@/data/questions";

type Props = {
  question: Question;
  selected: number | undefined;
  onSelect: (optionIndex: number) => void;
};

export default function QuestionCard({
  question,
  selected,
  onSelect,
}: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">
        {question.id + 1}. {question.question}
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {question.options.map((opt, index) => (
          <button
            key={index}
            onClick={() => onSelect(index)}
            className={`p-4 rounded-xl text-left transition-all duration-200 border-2 ${
              selected === index
                ? "bg-purple-600 text-white border-purple-700 shadow-md"
                : "bg-gray-50 text-gray-700 border-gray-200 hover:border-purple-300 hover:bg-purple-50"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}
