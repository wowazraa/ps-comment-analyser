'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, MessageSquare, Eye, Smile, Lightbulb } from 'lucide-react';
import { AIWarningBanner } from './AIWarningBanner';

interface AdditionalInsightsProps {
  insights: {
    uniquePatterns: string;
    recurringDiscussions: string;
    notableObservations: string;
    insideJokes: string;
    futureIdeas: string;
  };
}

const INSIGHT_ICONS = [
  { icon: MapPin, label: 'Unique Patterns' },
  { icon: MessageSquare, label: 'Recurring Discussions' },
  { icon: Eye, label: 'Notable Observations' },
  { icon: Smile, label: 'Inside Jokes & Memes' },
  { icon: Lightbulb, label: 'Future Content Ideas' },
];

export function AdditionalInsights({ insights }: AdditionalInsightsProps) {
  const insightItems = [
    { key: 'uniquePatterns', label: 'Unique Patterns', icon: MapPin },
    { key: 'recurringDiscussions', label: 'Recurring Discussions', icon: MessageSquare },
    { key: 'notableObservations', label: 'Notable Observations', icon: Eye },
    { key: 'insideJokes', label: 'Inside Jokes & Memes', icon: Smile },
    { key: 'futureIdeas', label: 'Future Content Ideas', icon: Lightbulb },
  ];

  return (
    <section className="mb-12">
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Additional Insights</h2>
        <p className="text-gray-600">Deeper analysis and observations</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {insightItems.map((item, index) => {
          const Icon = item.icon;
          const content = insights[item.key as keyof typeof insights];
          
          return (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Icon className="h-5 w-5 text-indigo-600" />
                  <CardTitle className="text-lg">
                    {item.label} #{index + 1}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 leading-relaxed">{content}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <AIWarningBanner />
    </section>
  );
}

