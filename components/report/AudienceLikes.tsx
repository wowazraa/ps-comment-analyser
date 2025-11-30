'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2 } from 'lucide-react';

interface AudienceLikesProps {
  likes: Array<{
    feature: string;
    count: number;
    description: string;
  }>;
}

export function AudienceLikes({ likes }: AudienceLikesProps) {
  return (
    <section className="mb-12">
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Audience Likes</h2>
        <p className="text-gray-600">Features praised by viewers</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {likes.map((like, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-600" />
                  <CardTitle className="text-lg">{like.feature}</CardTitle>
                </div>
                <Badge variant="secondary">{like.count} comments</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 leading-relaxed">{like.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

