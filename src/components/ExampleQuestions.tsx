import React from "react";
import { EXAMPLE_QUESTIONS } from "../constants.ts";

interface Props {
  onSelect?: (question: string) => void;
}

const ExampleQuestions: React.FC<Props> = ({ onSelect }) => {
  return (
    <div className="mt-6">
      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
        Suggested Questions
      </p>
      <div className="flex flex-wrap gap-2">
        {EXAMPLE_QUESTIONS.map((q: string, idx: number) => (
          <button
            key={idx}
            onClick={() => onSelect?.(q)}
            className="text-sm bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-100 px-3 py-1.5 rounded-full transition-all text-left"
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ExampleQuestions;
