import React, { useState } from "react";
import type { Source } from "../../types";

interface Props {
  sources: Source[];
}

const SourceList: React.FC<Props> = ({ sources }) => {
  const [isOpen, setIsOpen] = useState(true);

  if (!sources || sources.length === 0) return null;

  return (
    <div className="mt-8">
      <div className="flex items-center justify-between mb-4 border-b border-slate-200 pb-2">
        <div className="flex items-center space-x-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-slate-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          <h2 className="text-lg font-bold text-slate-800">Verified Sources</h2>
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-sm text-indigo-600 hover:text-indigo-800 font-medium"
        >
          {isOpen ? "Hide Citations" : "Show Citations"}
        </button>
      </div>

      <p className="text-xs text-slate-400 mb-4 italic">
        Retrieved from official university policy documents
      </p>

      {isOpen && (
        <div className="grid grid-cols-1 gap-4">
          {sources.map((source, index) => (
            <div
              key={index}
              className="bg-white rounded-lg border border-slate-200 p-4 shadow-sm hover:border-indigo-200 transition-colors"
            >
              <div className="flex items-center space-x-2 mb-2">
                <span className="bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                  Doc {index + 1}
                </span>
                <h3 className="text-sm font-bold text-slate-700 truncate">
                  {source.document}
                </h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed italic border-l-2 border-slate-100 pl-3">
                "{source.excerpt}"
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SourceList;
