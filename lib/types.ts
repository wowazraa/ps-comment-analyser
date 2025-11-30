export type Platform = 'play-store' | 'app-store';

export interface Review {
  id: string;
  userName: string;
  rating: number; // 1-5
  text: string;
  date: Date;
  helpfulCount?: number;
  appVersion?: string;
}

export interface AppInfo {
  name: string;
  icon?: string;
  developer: string;
  rating: number;
  platform: Platform;
}

export interface ScrapeResult {
  appInfo: AppInfo;
  reviews: Review[];
  totalReviews: number;
}

export interface Statistics {
  totalReviews: number;
  averageRating: number;
  ratingDistribution: {
    '1': number;
    '2': number;
    '3': number;
    '4': number;
    '5': number;
  };
  ratingTrend: Array<{
    date: string;
    averageRating: number;
    count: number;
  }>;
}

export interface SentimentAnalysis {
  positive: number; // percentage
  neutral: number; // percentage
  negative: number; // percentage
  positiveWords: Array<{ word: string; count: number }>;
  negativeWords: Array<{ word: string; count: number }>;
  positivePhrases: Array<{ phrase: string; count: number }>; // En çok kullanılan pozitif cümleler
  negativePhrases: Array<{ phrase: string; count: number }>; // En çok kullanılan negatif cümleler
}

export interface TopicAnalysis {
  performance: number;
  uiux: number;
  bugs: number;
  featureRequests: number;
  customerService: number;
}

export interface TrendAnalysis {
  last30Days: Array<{
    date: string;
    positive: number;
    neutral: number;
    negative: number;
  }>;
  versionChanges: Array<{
    version: string;
    averageRating: number;
    reviewCount: number;
  }>;
  topTopics: Array<{ topic: string; count: number }>;
}

export interface AnalysisResult {
  statistics: Statistics;
  sentiment: SentimentAnalysis;
  topics: TopicAnalysis;
  trends: TrendAnalysis;
}


