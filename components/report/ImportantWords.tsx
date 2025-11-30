'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';

interface ImportantWordsProps {
  words: Array<{
    word: string;
    frequency: number;
    category: string;
    sentiment: string;
  }>;
}

export function ImportantWords({ words }: ImportantWordsProps) {
  const [selectedWord, setSelectedWord] = useState<typeof words[0] | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleClick = (word: typeof words[0]) => {
    setSelectedWord(word);
    setIsDialogOpen(true);
  };

  return (
    <>
      <section className="mb-12">
        <div className="mb-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Most Important Words ({words.length} words)
          </h2>
        </div>

        <Card>
          <CardContent className="p-6">
            <div className="space-y-4">
              {words.map((item, index) => (
                <div
                  key={index}
                  className="border-b border-gray-200 pb-4 last:border-0 last:pb-0 hover:bg-gray-50 p-3 rounded-lg transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-gray-500">#{index + 1}</span>
                        <span className="text-lg font-bold text-gray-900">{item.word}</span>
                      </div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge variant="outline" className="text-xs">
                          {item.category}
                        </Badge>
                        <Badge
                          variant="secondary"
                          className={`text-xs ${
                            item.sentiment === 'positive'
                              ? 'bg-green-100 text-green-700'
                              : item.sentiment === 'negative'
                              ? 'bg-red-100 text-red-700'
                              : 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          {item.sentiment === 'positive' ? 'Positive' : item.sentiment === 'negative' ? 'Negative' : 'Neutral'}
                        </Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-900">Frequency:</p>
                      <p className="text-lg font-bold text-indigo-600">{item.frequency}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleClick(item)}
                    className="text-xs text-indigo-600 hover:text-indigo-800 mt-2 underline cursor-pointer"
                  >
                    Click to see details →
                  </button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Modal */}
      {isDialogOpen && selectedWord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50" onClick={() => setIsDialogOpen(false)}>
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4 p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">Word Details</h3>
              <button
                onClick={() => setIsDialogOpen(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-1">Word:</p>
                <p className="text-lg font-bold text-gray-900">{selectedWord.word}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-1">Frequency:</p>
                <p className="text-xl font-bold text-indigo-600">{selectedWord.frequency} times</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-1">Category:</p>
                <Badge variant="outline">{selectedWord.category}</Badge>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-1">Sentiment:</p>
                <Badge
                  variant="secondary"
                  className={
                    selectedWord.sentiment === 'positive'
                      ? 'bg-green-100 text-green-700'
                      : selectedWord.sentiment === 'negative'
                      ? 'bg-red-100 text-red-700'
                      : 'bg-gray-100 text-gray-700'
                  }
                >
                  {selectedWord.sentiment === 'positive' ? 'Positive' : selectedWord.sentiment === 'negative' ? 'Negative' : 'Neutral'}
                </Badge>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

