'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { AIWarningBanner } from './AIWarningBanner';

interface SentimentAnalysisProps {
  sentiment: {
    breakdown: Array<{
      emotion: string;
      percentage: number;
      color: string;
    }>;
    overall: string;
  };
}

const EMOTION_LABELS: Record<string, string> = {
  happiness: 'Happiness',
  excitement: 'Excitement',
  gratitude: 'Gratitude',
  curiosity: 'Curiosity',
  anxiety: 'Anxiety',
  frustration: 'Frustration',
  disappointment: 'Disappointment',
  neutral: 'Neutral',
};

export function SentimentAnalysis({ sentiment }: SentimentAnalysisProps) {
  const chartData = sentiment.breakdown.map(item => ({
    name: EMOTION_LABELS[item.emotion] || item.emotion,
    value: item.percentage,
    color: item.color,
  }));

  return (
    <section className="mb-12">
      <div className="mb-6">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
          Sentiment Analysis
        </h2>
        <p className="text-gray-600 text-lg">Overall emotional tone and distribution of comments</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Donut Chart */}
        <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 border-0 bg-white">
          <CardHeader className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-t-lg">
            <CardTitle className="text-lg font-semibold text-gray-800">Sentiment Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => `${value}%`}
                />
                <Legend
                  verticalAlign="bottom"
                  height={36}
                  formatter={(value) => value}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Right: Progress Bars */}
        <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 border-0 bg-white">
          <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-t-lg">
            <CardTitle className="text-lg font-semibold text-gray-800">Detailed breakdown of detected emotions</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              {sentiment.breakdown.map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-gray-700">
                      {EMOTION_LABELS[item.emotion] || item.emotion}
                    </span>
                    <span className="text-gray-600">{item.percentage}%</span>
                  </div>
                  <Progress value={item.percentage} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <AIWarningBanner />
    </section>
  );
}

