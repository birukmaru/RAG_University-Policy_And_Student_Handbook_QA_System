import React, { useState } from "react";
import type { FormEvent } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import LoadingState from "./components/LoadingState";
import ExampleQuestions from "./components/ExampleQuestions";
import SourceList from "./components/SourceList";
import { askQuestion, mockAskQuestion } from "../services/api";
import type { AskResponse } from "../types";

const App: React.FC = () => {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AskResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Toggle this to true to use real backend, false for local mock demo
  const USE_REAL_BACKEND = false;

  const handleSubmit = async (e?: FormEvent) => {
    if (e) e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      let data: AskResponse;
      if (USE_REAL_BACKEND) {
        data = await askQuestion(query);
      } else {
        data = await mockAskQuestion(query);
      }
      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "An error occurred. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Example selection is handled directly via `triggerSearch` below.

  // We can't easily trigger the form submit from ExampleQuestions without a shared ref or a useEffect.
  // Let's create a direct handler for example clicks.
  const triggerSearch = async (question: string) => {
    setQuery(question);
    setIsLoading(true);
    setError(null);
    setResult(null);
    try {
      let data: AskResponse;
      if (USE_REAL_BACKEND) {
        data = await askQuestion(question);
      } else {
        data = await mockAskQuestion(question);
      }
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow max-w-4xl mx-auto w-full px-4 pt-12 pb-20">
        <section className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
            How can we help you today?
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Get instant, accurate answers about university regulations, student
            conduct, and academic procedures.
          </p>
        </section>

        <section className="relative group">
          <form onSubmit={handleSubmit} className="relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. What is the policy on course withdrawal?"
              className="w-full bg-white border-2 border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 rounded-2xl py-5 pl-6 pr-32 text-lg shadow-sm transition-all outline-none"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !query.trim()}
              className={`absolute right-2 top-2 bottom-2 px-6 rounded-xl font-bold text-sm flex items-center justify-center transition-all ${
                isLoading || !query.trim()
                  ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                  : "bg-indigo-900 text-white hover:bg-indigo-800 shadow-md active:scale-95"
              }`}
            >
              {isLoading ? (
                <svg
                  className="animate-spin h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
              ) : (
                <>
                  <span className="mr-2">Ask Now</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </>
              )}
            </button>
          </form>

          {!isLoading && !result && !error && (
            <ExampleQuestions onSelect={triggerSearch} />
          )}
        </section>

        {isLoading && <LoadingState />}

        {error && (
          <div className="mt-8 bg-red-50 border border-red-200 rounded-xl p-6 flex items-start space-x-4">
            <div className="bg-red-100 p-2 rounded-full">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-red-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-red-800 mb-1">
                Could not find an answer
              </h3>
              <p className="text-red-700 text-sm leading-relaxed">{error}</p>
              <button
                onClick={() => setQuery("")}
                className="mt-3 text-xs font-bold text-red-800 uppercase tracking-wider hover:underline"
              >
                Clear Search
              </button>
            </div>
          </div>
        )}

        {result && (
          <div className="mt-12 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
              <div className="flex items-center space-x-2 mb-6 text-indigo-900">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                  />
                </svg>
                <h2 className="text-xl font-bold tracking-tight">
                  Policy Summary
                </h2>
              </div>
              <div className="prose prose-slate max-w-none">
                <p className="text-slate-800 text-lg leading-relaxed whitespace-pre-wrap">
                  {result.answer}
                </p>
              </div>
            </div>

            <SourceList sources={result.sources} />

            <div className="bg-indigo-50 rounded-xl p-4 text-center">
              <p className="text-sm text-indigo-700">
                Was this answer helpful?
                <button className="ml-4 font-bold hover:underline">Yes</button>
                <button className="ml-4 font-bold hover:underline">No</button>
              </p>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;
