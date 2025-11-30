export interface AnalysisReport {
  appInfo: {
    name: string;
    developer: string;
    platform: 'playstore' | 'appstore';
    icon?: string;
    analyzedAt: Date;
  };
  sentiment: {
    breakdown: Array<{
      emotion: string;
      percentage: number;
      color: string;
    }>;
    overall: string;
  };
  summary: string;
  themes: Array<{
    title: string;
    count: number;
    description: string;
    subtopics: Array<{ name: string; count: number }>;
    representativeComments: string[];
  }>;
  wordCloud: {
    words: Array<{ text: string; value: number; sentiment: string }>;
    stats: {
      total: number;
      unique: number;
      sentiment: string;
    };
    categories: string[];
  };
  importantWords: Array<{
    word: string;
    frequency: number;
    category: string;
    sentiment: string;
  }>;
  topMoments: Array<{
    timestamp: string;
    sentiment: string;
    count: number;
    description: string;
    comments: string[];
  }>;
  likes: Array<{
    feature: string;
    count: number;
    description: string;
  }>;
  dislikes: Array<{
    feature: string;
    count: number;
    description: string;
  }>;
  topComments: Array<{
    username: string;
    text: string;
    likes: number;
    sentiment: string;
    category: string;
  }>;
  suggestions: Array<{
    title: string;
    description: string;
  }>;
  insights: {
    uniquePatterns: string;
    recurringDiscussions: string;
    notableObservations: string;
    insideJokes: string;
    futureIdeas: string;
  };
}

