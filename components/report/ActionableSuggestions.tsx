'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Lightbulb } from 'lucide-react';

interface ActionableSuggestionsProps {
  suggestions: Array<{
    title: string;
    description: string;
  }>;
}

const EMOJI_NUMBERS = ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣'];

export function ActionableSuggestions({ suggestions }: ActionableSuggestionsProps) {
  return (
    <section className="mb-12">
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Actionable Suggestions</h2>
        <p className="text-gray-600">Practical suggestions and strategies for improvement</p>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="space-y-6">
            {suggestions.map((suggestion, index) => (
              <div key={index} className="border-b border-gray-200 pb-6 last:border-0 last:pb-0">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{EMOJI_NUMBERS[index] || `${index + 1}.`}</span>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 mb-2">{suggestion.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{suggestion.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}

