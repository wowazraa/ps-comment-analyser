'use client';

import { AIWarningBanner } from './AIWarningBanner';

interface AnalysisSummaryProps {
  summary: string;
}

export function AnalysisSummary({ summary }: AnalysisSummaryProps) {
  return (
    <section className="mb-12">
      <div className="mb-6">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
          Analysis Summary
        </h2>
        <p className="text-gray-600 text-lg">Overall analysis and main topics of the application</p>
      </div>

      <div className="bg-gradient-to-br from-white to-indigo-50 rounded-2xl border border-indigo-100 p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
        <p className="text-gray-700 leading-relaxed whitespace-pre-line text-lg">
          {summary}
        </p>
      </div>

      <AIWarningBanner />
    </section>
  );
}

