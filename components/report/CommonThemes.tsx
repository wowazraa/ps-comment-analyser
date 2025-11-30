'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AIWarningBanner } from './AIWarningBanner';

interface CommonThemesProps {
  themes: Array<{
    title: string;
    count: number;
    description: string;
    subtopics: Array<{ name: string; count: number }>;
    representativeComments: string[];
  }>;
}

export function CommonThemes({ themes }: CommonThemesProps) {
  return (
    <section className="mb-12">
      <div className="mb-6">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2">
          Common Themes
        </h2>
        <p className="text-gray-600 text-lg">Most discussed topics and categories</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {themes.map((theme, index) => (
          <Card key={index} className="hover:shadow-xl transition-all duration-300 border-0 bg-white shadow-lg hover:-translate-y-1">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg flex items-center gap-2">
                  <span className="text-indigo-600">📌</span>
                  {theme.title}
                </CardTitle>
                <Badge variant="secondary">{theme.count} comments</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-gray-600 leading-relaxed">
                {theme.description}
              </p>

              {theme.subtopics.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Subtopics:</p>
                  <ul className="space-y-1">
                    {theme.subtopics.map((subtopic, idx) => (
                      <li key={idx} className="text-sm text-gray-600 flex items-center gap-2">
                        <span className="text-indigo-600">•</span>
                        {subtopic.name} ({subtopic.count} comments)
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {theme.representativeComments.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">
                    Representative Comments:
                  </p>
                  <div className="space-y-2">
                    {theme.representativeComments.slice(0, 4).map((comment, idx) => (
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

      <AIWarningBanner />
    </section>
  );
}

