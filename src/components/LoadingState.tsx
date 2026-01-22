import React from "react";

const LoadingState: React.FC = () => {
  return (
    <div className="space-y-6 animate-pulse mt-8">
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <div className="h-4 bg-slate-200 rounded w-1/4 mb-4"></div>
        <div className="space-y-3">
          <div className="h-3 bg-slate-100 rounded w-full"></div>
          <div className="h-3 bg-slate-100 rounded w-full"></div>
          <div className="h-3 bg-slate-100 rounded w-5/6"></div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="h-32 bg-slate-100 rounded-xl border border-slate-200"></div>
        <div className="h-32 bg-slate-100 rounded-xl border border-slate-200"></div>
      </div>
    </div>
  );
};

export default LoadingState;
