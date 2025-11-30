'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Smile } from 'lucide-react';

interface WordCloudSectionProps {
  wordCloud: {
    words: Array<{ text: string; value: number; sentiment: string }>;
    stats: {
      total: number;
      unique: number;
      sentiment: string;
    };
    categories: string[];
  };
}

export function WordCloudSection({ wordCloud }: WordCloudSectionProps) {
  // Word cloud için basit bir görselleştirme
  const topWords = wordCloud.words.slice(0, 30);
  const maxValue = Math.max(...topWords.map(w => w.value));

  return (
    <section className="mb-12">
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Word Cloud</h2>
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <span>{wordCloud.stats.unique} unique words • {wordCloud.stats.total} total words</span>
          <Badge variant="secondary" className="flex items-center gap-1">
            <Smile className="h-3 w-3" />
            {wordCloud.stats.sentiment}
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Statistics */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Statistics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-sm text-gray-600">Total words:</p>
              <p className="text-2xl font-bold text-gray-900">{wordCloud.stats.total}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Unique words:</p>
              <p className="text-2xl font-bold text-gray-900">{wordCloud.stats.unique}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Overall sentiment:</p>
              <Badge className={wordCloud.stats.sentiment === 'Positive' ? 'bg-green-500' : 'bg-red-500'}>
                {wordCloud.stats.sentiment}
              </Badge>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-2">Main Categories:</p>
              <ul className="space-y-1">
                {wordCloud.categories.map((cat, idx) => (
                  <li key={idx} className="text-sm text-gray-700">• {cat}</li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Center: Word Cloud Visualization */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">Word Cloud</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2 items-center justify-center min-h-[300px] p-4">
              {topWords.map((word, idx) => {
                const size = Math.max(12, (word.value / maxValue) * 32);
                const color = word.sentiment === 'positive' 
                  ? 'text-green-600' 
                  : word.sentiment === 'negative' 
                  ? 'text-red-600' 
                  : 'text-gray-600';
                
                return (
                  <span
                    key={idx}
                    className={`${color} font-medium hover:scale-110 transition-transform cursor-pointer`}
                    style={{ fontSize: `${size}px` }}
                    title={`${word.text}: ${word.value} uses`}
                  >
                    {word.text}
                  </span>
                );
              })}
            </div>
            <p className="text-xs text-gray-500 mt-4 text-center">
              Note: Stop-words (ve, bir, bu...) çıkarılmıştır
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

