'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { AnalysisResult, AppInfo } from '@/lib/types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

interface AnalysisReportProps {
  appInfo: AppInfo;
  analysis: AnalysisResult;
}

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#00ff00'];
const SENTIMENT_COLORS = {
  positive: '#22c55e',
  neutral: '#eab308',
  negative: '#ef4444',
};

export function AnalysisReport({ appInfo, analysis }: AnalysisReportProps) {
  const ratingData = [
    { name: '1 Yıldız', value: analysis.statistics.ratingDistribution['1'] },
    { name: '2 Yıldız', value: analysis.statistics.ratingDistribution['2'] },
    { name: '3 Yıldız', value: analysis.statistics.ratingDistribution['3'] },
    { name: '4 Yıldız', value: analysis.statistics.ratingDistribution['4'] },
    { name: '5 Yıldız', value: analysis.statistics.ratingDistribution['5'] },
  ];

  const sentimentData = [
    { name: 'Pozitif', value: analysis.sentiment.positive, color: SENTIMENT_COLORS.positive },
    { name: 'Nötr', value: analysis.sentiment.neutral, color: SENTIMENT_COLORS.neutral },
    { name: 'Negatif', value: analysis.sentiment.negative, color: SENTIMENT_COLORS.negative },
  ];

  const topicData = [
    { name: 'Performans', value: analysis.topics.performance },
    { name: 'UI/UX', value: analysis.topics.uiux },
    { name: 'Bug', value: analysis.topics.bugs },
    { name: 'Özellik İsteği', value: analysis.topics.featureRequests },
    { name: 'Müşteri Hizmetleri', value: analysis.topics.customerService },
  ];

  return (
    <div className="space-y-6">
      {/* App Info */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            {appInfo.icon && (
              <img src={appInfo.icon} alt={appInfo.name} className="w-16 h-16 rounded-lg" />
            )}
            <div>
              <CardTitle>{appInfo.name}</CardTitle>
              <CardDescription>{appInfo.developer}</CardDescription>
            </div>
            <div className="ml-auto text-right">
              <div className="text-3xl font-bold">{appInfo.rating.toFixed(1)}</div>
              <div className="text-sm text-muted-foreground">Ortalama Puan</div>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Toplam Yorum</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{analysis.statistics.totalReviews}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Ortalama Puan</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{analysis.statistics.averageRating.toFixed(1)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Pozitif Yorumlar</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">{analysis.sentiment.positive}%</div>
          </CardContent>
        </Card>
      </div>

      {/* Rating Distribution */}
      <Card>
        <CardHeader>
          <CardTitle>Puan Dağılımı</CardTitle>
          <CardDescription>Yıldız puanlarının dağılımı</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={ratingData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Sentiment Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Duygu Analizi</CardTitle>
            <CardDescription>Yorumların duygu dağılımı</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={sentimentData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {sentimentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Konu Analizi</CardTitle>
            <CardDescription>Yorumlarda en çok bahsedilen konular</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topicData.map((topic) => (
                <div key={topic.name} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>{topic.name}</span>
                    <span className="font-medium">{topic.value}%</span>
                  </div>
                  <Progress value={topic.value} />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Rating Trend */}
      {analysis.statistics.ratingTrend.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Puan Trendi</CardTitle>
            <CardDescription>Zaman içinde ortalama puan değişimi</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={analysis.statistics.ratingTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis domain={[0, 5]} />
                <Tooltip />
                <Line type="monotone" dataKey="averageRating" stroke="#8884d8" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      {/* Top Words */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>En Çok Kullanılan Pozitif Kelimeler</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {analysis.sentiment.positiveWords.length > 0 ? (
                analysis.sentiment.positiveWords.map((word) => (
                  <Badge key={word.word} variant="secondary" className="text-green-600">
                    {word.word} ({word.count})
                  </Badge>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">Henüz analiz edilmedi</p>
              )}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>En Çok Kullanılan Negatif Kelimeler</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {analysis.sentiment.negativeWords.length > 0 ? (
                analysis.sentiment.negativeWords.map((word) => (
                  <Badge key={word.word} variant="secondary" className="text-red-600">
                    {word.word} ({word.count})
                  </Badge>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">Henüz analiz edilmedi</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Phrases */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>En Çok Kullanılan Pozitif Cümleler</CardTitle>
            <CardDescription>AI tarafından tespit edilen en sık kullanılan pozitif ifadeler</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {analysis.sentiment.positivePhrases && analysis.sentiment.positivePhrases.length > 0 ? (
                analysis.sentiment.positivePhrases.map((phrase, index) => (
                  <div key={index} className="p-3 bg-green-50 dark:bg-green-950 rounded-lg border border-green-200 dark:border-green-800">
                    <p className="text-sm font-medium text-green-900 dark:text-green-100">
                      &ldquo;{phrase.phrase}&rdquo;
                    </p>
                    <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                      {phrase.count} kez kullanıldı
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">Henüz analiz edilmedi</p>
              )}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>En Çok Kullanılan Negatif Cümleler</CardTitle>
            <CardDescription>AI tarafından tespit edilen en sık kullanılan negatif ifadeler</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {analysis.sentiment.negativePhrases && analysis.sentiment.negativePhrases.length > 0 ? (
                analysis.sentiment.negativePhrases.map((phrase, index) => (
                  <div key={index} className="p-3 bg-red-50 dark:bg-red-950 rounded-lg border border-red-200 dark:border-red-800">
                    <p className="text-sm font-medium text-red-900 dark:text-red-100">
                      &ldquo;{phrase.phrase}&rdquo;
                    </p>
                    <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                      {phrase.count} kez kullanıldı
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">Henüz analiz edilmedi</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


