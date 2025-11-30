'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MessageSquare, ThumbsUp } from 'lucide-react';

interface TopCommentsProps {
  comments: Array<{
    username: string;
    text: string;
    likes: number;
    sentiment: string;
    category: string;
  }>;
}

export function TopComments({ comments }: TopCommentsProps) {
  return (
    <section className="mb-12">
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Top Liked Comments</h2>
        <p className="text-gray-600">Most liked comments from the application</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {comments.map((comment, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-900">@{comment.username}</span>
                  <Badge variant="outline" className="text-xs">#{index + 1}</Badge>
                </div>
              </div>
              <div className="border-t border-gray-200 pt-3 mb-3">
                <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {comment.text}
                </p>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant="secondary" className="flex items-center gap-1 text-xs">
                  <ThumbsUp className="h-3 w-3" />
                  {comment.likes} positive
                </Badge>
                <Badge
                  variant="secondary"
                  className={`text-xs ${
                    comment.sentiment === 'Positive'
                      ? 'bg-green-100 text-green-700'
                      : comment.sentiment === 'Negative'
                      ? 'bg-red-100 text-red-700'
                      : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {comment.sentiment}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {comment.category}
                </Badge>
                <button className="text-xs text-indigo-600 hover:text-indigo-800 ml-auto">
                  Reply
                </button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

