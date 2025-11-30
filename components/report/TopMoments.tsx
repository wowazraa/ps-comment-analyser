'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock } from 'lucide-react';

interface TopMomentsProps {
  moments: Array<{
    timestamp: string;
    sentiment: string;
    count: number;
    description: string;
    comments: string[];
  }>;
}

export function TopMoments({ moments }: TopMomentsProps) {
  return (
    <section className="mb-12">
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Top Moments</h2>
        <p className="text-gray-600">Moments in the application that received the most engagement</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {moments.map((moment, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-indigo-600" />
                  <CardTitle className="text-lg">{moment.timestamp}</CardTitle>
                </div>
                <div className="flex items-center gap-2">
                  <Badge
                    className={
                      moment.sentiment === 'Positive'
                        ? 'bg-green-500'
                        : moment.sentiment === 'Negative'
                        ? 'bg-red-500'
                        : 'bg-gray-500'
                    }
                  >
                    {moment.sentiment}
                  </Badge>
                  <Badge variant="secondary">{moment.count} comments</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-gray-600 leading-relaxed">{moment.description}</p>
              
              {moment.comments.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">
                    Representative Comments ({moment.comments.length}):
                  </p>
                  <div className="space-y-2">
                    {moment.comments.map((comment, idx) => (
                      <div
                        key={idx}
                        className="bg-gray-50 rounded-lg p-3 text-sm text-gray-700 border-l-2 border-indigo-500"
                      >
                        #{idx + 1} &quot;{comment}&quot;
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

