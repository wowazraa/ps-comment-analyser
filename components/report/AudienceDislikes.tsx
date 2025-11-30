'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { XCircle } from 'lucide-react';

interface AudienceDislikesProps {
  dislikes: Array<{
    feature: string;
    count: number;
    description: string;
  }>;
}

export function AudienceDislikes({ dislikes }: AudienceDislikesProps) {
  return (
    <section className="mb-12">
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Audience Dislikes</h2>
        <p className="text-gray-600">Features criticized by viewers</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {dislikes.map((dislike, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <XCircle className="h-5 w-5 text-red-600" />
                  <CardTitle className="text-lg">{dislike.feature}</CardTitle>
                </div>
                <Badge variant="secondary">{dislike.count} comments</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 leading-relaxed">{dislike.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

